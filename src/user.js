// 用户类图标共用：人像（往左挪，给右边的角标 / 加减号让位）+ 右下角标
// 人像和 user 用同一套纵向尺寸、外缘固定（线宽往里长）：头的外缘直径 10.5、顶 2（圆心 (9, 7.25)），肩膀顶 14、底 22；
// 肩膀外缘 2–16（14 宽，user 是 18 宽）。头和 user 一样大，user 和 user-plus 并排时不差一号
// 角标中心 BADGE = (18, 17)；一个隐藏的遮挡圆（半径 HOLE）让肩膀在角标附近断开（同 user-cog / server-cog 的做法），
// 角标自己也标成刀，不会被遮挡圆删掉
import { GAP, place } from './clearance'
import { circle } from './geometry'
import { clear, solid } from './solid'
import { cornerScale, outlines } from './symbols'
import { affine } from './transform'

export const BADGE = [18, 17]
const HOLE = 4.25

const head = stroke => circle(9, 7.25, 5.25 - stroke / 2)
const shoulders = (stroke) => {
  const h = stroke / 2
  return `M${2 + h} ${22 - h}A${7 - h} ${8 - stroke} 0 0 1 ${16 - h} ${22 - h}`
}
// 描边版的人像：头 + 肩膀弧线（user-plus / -minus / -x / -check / -cog 也用）
export const figure = stroke => [head(stroke), shoulders(stroke)]
// 实心版的人像：头填实、肩膀封口填实
export const figureSolid = stroke => solid([head(stroke), `${shoulders(stroke)}Z`])

// 实心版：在描边版遮挡圆的位置挖出圆形的缝（外缘离遮挡圆 GAP + 半个线宽，和描边版肩膀的断口一样），再把角标画成线
const figureFill = (stroke, r, badge) => [
  figureSolid(stroke),
  clear(circle(BADGE[0], BADGE[1], r), GAP),
  ...badge,
]

const hole = r => ({ d: circle(BADGE[0], BADGE[1], r), cut: true, hidden: true, occlude: true })
const asBadge = p => (typeof p === 'string' ? { d: p, cut: true } : { ...p, cut: true })

// 符号角标：symbols.js 里的符号（时钟、盾牌……），大小和各系列的角标一致；opts 是图标的绘制参数（radius、stroke）
export function withSymbol(name, draw, tone, { radius, stroke }, { fill = false } = {}) {
  const k = cornerScale[name]
  const shape = place(outlines[name], BADGE, k)
  const r = shape.circle ?? Math.max(shape.box[2] - shape.box[0], shape.box[3] - shape.box[1]) / 2 * Math.SQRT2
  if (fill)
    return figureFill(stroke, Math.min(r, HOLE + 0.5), tone(draw(BADGE, k, radius)))
  return [...figure(stroke), hole(Math.min(r, HOLE + 0.5)), ...tone(draw(BADGE, k, radius)).map(asBadge)]
}

// 图标角标：把一个完整的 24 格图标缩到 K 倍放进角标（学士帽、房子、沙漏……），用细线（主线的 0.7 倍）：
// 缩小的图标和人像一样粗会糊成一团（细节 detail 的线宽上限 1.5 正好等于常规线宽，起不到变细的作用）
const K = 0.4
export function withIcon(draw, opts, tone = p => p, { fill = false } = {}) {
  const paths = draw(opts).map(p => (typeof p === 'string' ? { d: p } : p))
  const scaled = paths.map(p => ({ ...p, d: affine(p.d, K, K, BADGE[0] - 12 * K, BADGE[1] - 12 * K), thin: true, ...(p.dot ? { dot: p.dot * 0.75 } : {}) }))
  if (fill)
    return figureFill(opts.stroke, HOLE, tone(scaled))
  return [...figure(opts.stroke), hole(HOLE), ...tone(scaled).map(asBadge)]
}

// 自画角标：paths 直接按 BADGE 附近的坐标画；stroke 是线宽（人像按它定位）
export const withPaths = (paths, stroke, tone = p => p, { fill = false } = {}) => fill ? figureFill(stroke, HOLE, tone(paths)) : [...figure(stroke), hole(HOLE), ...tone(paths).map(asBadge)]
