import { rounded } from '../geometry'
import { doorway, ground, groundLine, opening } from '../scene'
import { knock, solid } from '../solid'

// 神社：缓坡屋顶，两道屋面越过屋脊交叉成千木；墙上一道长押，门居中
// 屋脊在 (12, 4.5)，屋面每走 2 降 1，檐端的墨迹正好到 2 / 22；千木伸出屋脊 2.5（墨迹离上边 2.5）；
// 墙外缘 6–18（12 宽，屋檐比墙多伸出约 3.5）；长押的上缘在 13；门外缘 9–15、顶 16
const apex = [12, 4.5]
const roofY = x => apex[1] + Math.abs(x - apex[0]) / 2
const chigi = 2.5 // 千木伸出屋脊的水平距离
const parts = (stroke) => {
  const h = stroke / 2
  const e = 2 + h
  return {
    g: ground(stroke),
    nageshi: 13 + h,
    wallL: 6 + h,
    wallR: 18 - h,
    roof: [
      `M${e} ${roofY(e)}L${apex[0] + chigi} ${apex[1] - chigi / 2}`,
      `M${24 - e} ${roofY(24 - e)}L${apex[0] - chigi} ${apex[1] - chigi / 2}`,
    ],
  }
}

export default ({ radius, stroke }) => {
  const { g, nageshi, wallL, wallR, roof } = parts(stroke)
  return [
    groundLine(stroke),
    ...roof,
    `M${wallL} ${roofY(wallL)}V${g}`,
    `M${wallR} ${roofY(wallR)}V${g}`,
    `M${wallL} ${nageshi}H${wallR}`,
    rounded(opening(9, 15, 16, stroke), radius, false),
  ]
}

// 实心：墙和屋面围成的一块，屋檐、千木照旧是线；长押挖成一道穿出两侧墙的缝，门挖空（洞外扩半个线宽后正好是
// 描边版门框的中心线），地平线最后画，门洞不切断它
export const fill = ({ radius, stroke }) => {
  const { g, nageshi, wallL, wallR, roof } = parts(stroke)
  return [
    solid(`M${wallL} ${roofY(wallL)}L${apex[0]} ${apex[1]}L${wallR} ${roofY(wallR)}V${g}H${wallL}Z`),
    ...roof,
    knock(`M${wallL - 2} ${nageshi}H${wallR + 2}`),
    doorway(9, 15, 16, radius, stroke),
    groundLine(stroke),
  ]
}
