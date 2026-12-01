import { crisp, rounded } from '../geometry'
import { doorway, ground, groundLine, lane, opening } from '../scene'
import { hole, knock, solid } from '../solid'

// 商店：45° 梯形遮阳棚，中间两条竖线分出三片，左门右窗；棚两端的尖角不随全局圆角
// 遮阳棚外缘顶 2.5、底 8.5（离底边 13.5 = 16px 的 9 像素），棚底两个尖的墨迹伸到约 2 / 22；店面墙外缘 3–21（18 宽，棚比墙多伸出 1）
// 左门外缘 6–10.5、顶 13；右窗外缘 12–18 × 13–17.5：墙、门、窗的竖线和空隙都是 1.5 一格（16px 下各 1 像素，窗内 2 像素），粗字重下也不粘
const parts = (radius, stroke) => {
  const h = stroke / 2
  const [top, bottom] = [lane(2.5, 1, stroke), lane(8.5, -1, stroke)]
  const half = 10 - h // 棚底半宽
  const rise = bottom - top
  return {
    h,
    top,
    bottom,
    half,
    g: ground(stroke),
    awning: rounded([
      [12 - half, bottom, crisp(radius)],
      [12 - half + rise, top],
      [12 + half - rise, top],
      [12 + half, bottom, crisp(radius)],
    ], radius),
    wallL: 3 + h,
    wallR: 21 - h,
  }
}
// 窗：外缘 12–18 × 13–17.5；inset 是从中心线再往里收的量（实心版的洞收半个线宽）
const pane = (stroke, inset) => {
  const [l, r, t, b] = [lane(12, 1, stroke) + inset, lane(18, -1, stroke) - inset, lane(13, 1, stroke) + inset, lane(17.5, -1, stroke) - inset]
  return [[l, t], [r, t], [r, b], [l, b]]
}

export default ({ radius, stroke }) => {
  const { top, bottom, g, awning, wallL, wallR } = parts(radius, stroke)
  return [
    groundLine(stroke),
    awning,
    `M10.5 ${top}V${bottom}`,
    `M13.5 ${top}V${bottom}`,
    `M${wallL} ${bottom}V${g}`,
    `M${wallR} ${bottom}V${g}`,
    rounded(opening(6, 10.5, 13, stroke), radius, false),
    rounded(pane(stroke, 0), radius),
  ]
}

// 实心：遮阳棚、店面各一块，中间挖开一道缝；棚上两道分隔线挖空（分成三片），门、窗挖空；地平线最后画
export const fill = ({ radius, stroke }) => {
  const { h, top, bottom, half, g, awning, wallL, wallR } = parts(radius, stroke)
  return [
    solid(awning),
    solid(`M${wallL} ${bottom}H${wallR}V${g}H${wallL}Z`),
    knock([`M${12 - half - stroke} ${bottom}H${12 + half + stroke}`, `M10.5 ${top - stroke}V${bottom}`, `M13.5 ${top - stroke}V${bottom}`]),
    doorway(6, 10.5, 13, radius, stroke),
    hole(rounded(pane(stroke, h), Math.max(0, radius - h))),
    groundLine(stroke),
  ]
}
