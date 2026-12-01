import { rounded } from '../geometry'
import { doorway, ground, groundLine, opening } from '../scene'
import { solid } from '../solid'

// 仓库：拱形屋顶的大棚，宽卷帘门上两道横缝
// 墙外缘 3–21（18 宽），拱从 10.5 起、拱顶外缘贴 2；卷帘门外缘 6–18、顶 10（12 × 12），两道横缝把门洞三等分
const parts = (stroke) => {
  const h = stroke / 2
  const g = ground(stroke)
  const [l, r, spring] = [3 + h, 21 - h, 10.5]
  const [top, bottom] = [10 + stroke, 22 - stroke]
  const y = i => +(top + (bottom - top) * i / 3).toFixed(3)
  return {
    shed: `M${l} ${g}V${spring}A${9 - h} ${spring - 2 - h} 0 0 1 ${r} ${spring}V${g}`,
    slats: { d: `M${6 + h} ${y(1)}H${18 - h}M${6 + h} ${y(2)}H${18 - h}`, thin: true },
  }
}

export default ({ radius, stroke }) => {
  const { shed, slats } = parts(stroke)
  return [
    groundLine(stroke),
    shed,
    rounded(opening(6, 18, 10, stroke), radius, false),
    slats,
  ]
}

// 实心：拱顶大棚填实；卷帘门挖空（洞外扩半个线宽后正好是描边版门框的中心线），门上两道横缝照旧是线，
// 地平线最后画，门洞不切断它
export const fill = ({ radius, stroke }) => {
  const { shed, slats } = parts(stroke)
  return [
    solid(`${shed}Z`),
    doorway(6, 18, 10, radius, stroke),
    slats,
    groundLine(stroke),
  ]
}
