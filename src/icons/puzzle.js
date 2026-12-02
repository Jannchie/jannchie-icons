import { rounded } from '../geometry'
import { solid } from '../solid'

// 拼图（模组）：方块 + 顶边、左边各一个圆形榫头；颈口两侧做圆滑过渡，榫头像从边里长出来
// 几何是 symbols.js 的 drawPuzzle 原样复制过来、按固定尺寸放：symbols 的 puzzle 会把方块边长吸到整数（11 或 13），
// 外框只有 16.5 和 20.3 两档，取不到中间。这里方块边长 12（常规字重下中心线 8.25–20.25，墨迹 7.5–21，宽 13.5 = 16px 的 9 像素），
// 榫头伸到墨迹约 3.2：外框约 18 见方（原来 16.5）
// 下面按「榫头在顶边、右边」来写，再左右镜像：这样划掉的斜线正好穿过方块的左上、右下两个角，不会切到榫头
const K = 12 / 5.15
// 方块右边、底边的外缘固定在 21（线宽往里长，细字重下四条边的中心线在 8.5 / 20.5）
const shape = (radius, stroke) => {
  const C = 21 - stroke / 2 - 3.5 * K
  const p = ([x, y]) => [C - x * K, C + y * K]
  const pt = q => p(q).map(v => +v.toFixed(3)).join(' ')
  // 榫头半径 1.3、圆心离边 0.55：颈口宽约 2.4；榫头伸出 0.55 + 1.3 = 1.85，方块边长 7 − 1.85
  const r = 1.3
  const out = 0.55
  const f = 0.5 // 颈口圆滑过渡在边和圆弧上各让出的长度
  const [x0, x1, y0, y1] = [-3.5, 3.5 - out - r, -3.5 + out + r, 3.5] // 方块
  const neck = Math.sqrt(r * r - out * out) // 颈口半宽
  const [tx, ry] = [(x0 + x1) / 2, (y0 + y1) / 2] // 顶边、右边的中点
  const corner = Math.min(radius, K)
  // 榫头：圆心 o，从颈口 from 沿圆往外绕到颈口 to（未镜像时顺时针），两端各退 f 的弧长
  const knob = (o, from, to) => {
    const ang = q => Math.atan2(q[1] - o[1], q[0] - o[0])
    const on = t => [o[0] + r * Math.cos(t), o[1] + r * Math.sin(t)]
    const [a, b] = [on(ang(from) + f / r), on(ang(to) - f / r)]
    // 镜像后绕向反过来
    return `Q${pt(from)} ${pt(a)}A${+(r * K).toFixed(3)} ${+(r * K).toFixed(3)} 0 1 0 ${pt(b)}Q${pt(to)} `
  }
  const top = [tx, y0 - out]
  const right = [x1 + out, ry]
  const a = rounded([[tx + neck + f, y0], [x1, y0], [x1, ry - neck - f]].map(p), corner, false)
  const b = rounded([[x1, ry + neck + f], [x1, y1], [x0, y1], [x0, y0], [tx - neck - f, y0]].map(p), corner, false)
  return `${a}${knob(right, [x1, ry - neck], [x1, ry + neck])}${b.replace(/^M/, '')}`
    + `${knob(top, [tx - neck, y0], [tx + neck, y0])}${pt([tx + neck + f, y0])}Z`
}

export default ({ radius, stroke }) => [shape(radius, stroke)]

// 实心：整块拼图
export const fill = ({ radius, stroke }) => [solid(shape(radius, stroke))]
