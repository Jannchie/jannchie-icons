// 把角标符号贴到某个角：按符号实际画出来的墨迹定位，而不是 symbols.js 里近似的外形框
// （对勾又宽又矮、锁比外形框大，按外形框定位会让角标离边忽远忽近）
import { blocked, place } from './clearance'
import { samples, segments } from './clip'
import * as symbols from './symbols'
import { cornerScale, outlines } from './symbols'
import { dotWidth } from './line-widths'

// 符号在 center、size 下的几何范围（中心线，不含线宽）：[x0, y0, x1, y1]
// 传了 stroke 时，圆点按实际画出来的半径算：圆点直径见 line-widths.js 的 dotWidth，往往比线宽粗，
// 把多出半个线宽的部分算进范围，调用方再加 h 就是真实墨迹（省略号的末点不会伸出贴边的位置）
export function extentOf(draw, center, size, radius, stroke) {
  let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity]
  for (const p of draw(center, size, radius)) {
    const pad = stroke != null && p.dot ? Math.max(0, dotWidth(p, stroke) / 2 - stroke / 2) : 0
    for (const s of segments(typeof p === 'string' ? p : p.d)) {
      for (const g of s.segs) {
        for (const [x, y] of samples(g, 8))
          [x0, y0, x1, y1] = [Math.min(x0, x - pad), Math.min(y0, y - pad), Math.max(x1, x + pad), Math.max(y1, y + pad)]
      }
    }
  }
  return [x0, y0, x1, y1]
}

// 符号在 at、k 下画出来的中心线采样点（给 clearance.js 的 blocked 按真实墨迹断线用）
function inkOf(draw, at, k, radius) {
  const pts = []
  for (const p of draw(at, k, radius)) {
    for (const s of segments(typeof p === 'string' ? p : p.d)) {
      // 直线也按 0.25 一步细分：只取两端的话，斜线中段贴近外框也查不出来
      for (const g of s.segs) {
        const [a, b] = [g.at(0), g.at(1)]
        const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.25))
        for (let i = 0; i <= n; i++)
          pts.push(g.at(i / n))
      }
    }
  }
  return pts
}

// 符号中心：让符号墨迹（中心线 + 半个线宽 h）的右缘贴到 right，下缘贴到 bottom（或上缘贴到 top，二选一）
// 符号画的时候会把自己吸到网格上、步长不一，所以先按原点量出的范围估一个位置，再在附近按 0.25 试几个候选，
// 取墨迹不越过边界、又最贴近边界的那个；结果吸到 0.25 的网格上
export function cornerCenter(draw, size, radius, stroke, { right, bottom, top }) {
  const h = stroke / 2
  const snap = v => Math.floor(v * 4 + 1e-6) / 4
  const [ox0, oy0, ox1, oy1] = extentOf(draw, [0, 0], size, radius, stroke)
  const cx = snap(right - h - ox1)
  const cy = bottom != null ? snap(bottom - h - oy1) : snap(top + h - oy0) + 0.25
  const offsets = [-1, -0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75, 1]
  let center = [cx, cy]
  let best = Infinity
  for (const dx of offsets) {
    for (const dy of offsets) {
      const [, ay0, ax1, ay1] = extentOf(draw, [cx + dx, cy + dy], size, radius, stroke)
      const mx = right - h - ax1
      const my = bottom != null ? bottom - h - ay1 : ay0 - h - top
      const miss = mx < -1e-6 || my < -1e-6 ? Infinity : mx + my
      if (miss < best - 1e-6)
        [best, center] = [miss, [cx + dx, cy + dy]]
    }
  }
  return center
}

// 摆一个角标：先按普通角标大小（cornerScale）乘上系列自己定的 grow（主体留给角标的空间各系列不同，见各系列模块）用 cornerCenter 贴角；
// ok(shape) 不满足时（比如断口太靠近外框的拐角），每次缩小 0.05 倍再摆，最小缩到普通大小的 minFit 倍（默认 MIN_FIT）。返回 { k, at, shape }：画符号用 k、at，断开轮廓用 shape
// 符号会把缩放吸到网格上（见 clearance.js 的 snap），相邻几档可能画出来一样大，所以缩不下去的符号要靠更低的 minFit
const MIN_FIT = 0.75
// 往角外多挪一点的符号：圆圈角标当作「小红点」式的指示标记，压在外框角外侧才平衡；圆形按设计规则可以比方形多出半格（离画布边 1.5）
const OUTWARD = { ring: 0.5 }
const outward = (name, { right, bottom, top }) => {
  const o = OUTWARD[name] ?? 0
  return { right: right + o, bottom: bottom == null ? bottom : bottom + o, top: top == null ? top : top - o }
}

// 同一组的符号（上下左右四个箭头）在同一个系列里要一样大：各自按 ok 缩小的话，竖长的、横宽的被截的程度不同，缩出来大小不一
const SIBLINGS = [['arrowUp', 'arrowDown', 'arrowLeft', 'arrowRight']]
const siblingsOf = name => SIBLINGS.find(g => g.includes(name)) ?? [name]

// 扁的、窄的符号（减号、省略号、感叹号）按自己的墨迹贴角，就和外框的边贴成一条：中间只隔一道缝，读成断开的边、一排虚线的边。
// 改按占位符号摆：位置、大小、外框的断口都按占位符号算，符号按自己的 cornerScale 画在占位符号的中心，浮在断开的角里
const STAND_IN = { minus: 'plus', ellipsis: 'plus', exclaim: 'question' }

export function fitBadge(name, draw, radius, stroke, anchor, ok = () => true, grow = 1, minFit = MIN_FIT) {
  const proxy = STAND_IN[name]
  if (proxy) {
    const fit = fitBadge(proxy, symbols[proxy], radius, stroke, anchor, ok, grow, minFit)
    const k = fit.k / cornerScale[proxy] * cornerScale[name]
    // 断口按一个方框算：占位符号和符号本身墨迹（中心线）的外接框。按墨迹算的话外框只在横杠、竖条旁边断开，
    // 剩下的边一直伸到符号旁边，符号还是像接在边上；按方框断开，角上空出一整块，符号浮在里面
    // 方框也写成采样点（四边每 0.25 一个点），按墨迹算断口、让位的地方（clearance.js 的 blocked、badge-room.js 的 inkBox、定位针）照常用
    const ink = [...fit.shape.pts, ...inkOf(draw, fit.at, k, radius)]
    const xs = ink.map(p => p[0])
    const ys = ink.map(p => p[1])
    const [x0, y0, x1, y1] = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]
    const edge = (a, b) => {
      const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.25))
      return Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n])
    }
    const pts = [...edge([x0, y0], [x1, y0]), ...edge([x1, y0], [x1, y1]), ...edge([x1, y1], [x0, y1]), ...edge([x0, y1], [x0, y0])]
    return { k, at: fit.at, shape: { ...fit.shape, pts } }
  }
  anchor = outward(name, anchor)
  const place1 = (n, d, s) => {
    const k = cornerScale[n] * s
    const at = cornerCenter(d, k, radius, stroke, anchor)
    return { k, at, shape: { ...place(outlines[n], at, k), pts: inkOf(d, at, k, radius) } }
  }
  // 每个兄弟符号各自能放下的最大倍数，取最小的那个
  const scaleOf = (n, d) => {
    let s = grow
    for (; s > minFit + 1e-6; s -= 0.05) {
      if (ok(place1(n, d, s).shape))
        break
    }
    return Math.max(s, minFit)
  }
  const s = Math.min(...siblingsOf(name).map(n => scaleOf(n, n === name ? draw : symbols[n])))
  return place1(name, draw, s)
}

// 常用的 ok 条件：外框右边（中心线 x = r）从 top（右边直线段的起点，圆角之前）往下，到角标断口之间至少留 MIN_EDGE——
// 太高的符号（音符、插头）会让右边在圆角刚拐过来就断掉，只剩一截像没收好的拐角
const MIN_EDGE = 3
export const roomOnRight = (stroke, r, top) => (shape) => {
  const right = blocked(shape, 'y', r, stroke)
  return !right || right[0] - top >= MIN_EDGE
}

// 底边（中心线 y = b）从 left（底边直线段的起点）往右，到角标断口之间至少留 min：断口太靠左，底边只剩一截像没画完
export const roomOnBottom = (stroke, b, left, min = 4) => (shape) => {
  const bottom = blocked(shape, 'x', b, stroke)
  return !bottom || bottom[0] - left >= min
}

// 右上角标下方：外框右边（中心线 x = r）从角标断口往下到 bottom（右边直线段的终点，圆角之前）至少留 MIN_EDGE——
// 太高的符号（插头）会让右边只剩底角上面一小截
export const roomBelow = (stroke, r, bottom) => (shape) => {
  const right = blocked(shape, 'y', r, stroke)
  return !right || bottom - right[1] >= MIN_EDGE
}

// 按固定中心摆角标（盾牌、定位针这类没有横平竖直外框角的系列）：贴墨迹边缘的话，圆的、方的、扁的符号中心各不相同，
// 一排看下来位置忽左忽右；固定中心后各符号落在同一个位置。从 grow 倍开始，墨迹（含半个线宽）超出 limit（右、下）就缩小 0.05 倍再试
export function centerBadge(name, draw, radius, stroke, center, limit, grow = 1) {
  const h = stroke / 2
  const o = OUTWARD[name] ?? 0
  ;[center, limit] = [[center[0] + o, center[1] + o], limit + o]
  let fit
  for (let s = grow; s >= MIN_FIT - 1e-6; s -= 0.05) {
    const k = cornerScale[name] * s
    const [, , x1, y1] = extentOf(draw, center, k, radius, stroke)
    fit = { k, at: center, shape: { ...place(outlines[name], center, k), pts: inkOf(draw, center, k, radius) } }
    if (x1 + h <= limit + 1e-6 && y1 + h <= limit + 1e-6)
      break
  }
  return fit
}

// 标记成角标：渲染时线宽比外框细（见 line-widths.js 的 DETAIL_RATIO）
// 加号、减号、叉只有一两笔、没有内部细节，变细后 16px 下发虚、看不清，保持外框线宽（name 是 cornerScale 里的符号名）
const FULL_WEIGHT = new Set(['plus', 'minus', 'cross'])
export const asBadge = (paths, name) => paths.map((p) => {
  const item = typeof p === 'string' ? { d: p } : p
  return FULL_WEIGHT.has(name) ? { ...item, detail: false } : { ...item, badge: true }
})

// 给任意底图叠一个右上角标：底图不动，角标按 cornerScale 的大小放在右上角（中心 (18, 6)）；
// 角标本身是刀，底图只在贴着角标墨迹的地方断开
export const overlayTopRight = (name, draw, tone, radius) =>
  asBadge(tone(draw([18, 6], cornerScale[name], radius)), name).map(p => ({ ...p, cut: true }))
