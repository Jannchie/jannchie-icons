import { rounded } from '../geometry'
import { dot, ground, lane } from '../scene'
import { knock, solid } from '../solid'

// 门：落在地面上的门板（外缘 6–18 × 2.5–22，两条竖边落到地面线上）+ 右侧门把手（x 14）；地面线比门板两边各宽出 3（墨迹 3–21）
const parts = (stroke) => {
  const h = stroke / 2
  const g = ground(stroke)
  return {
    floor: `M${3 + h} ${g}H${21 - h}`,
    panel: [[6 + h, g, 0], [6 + h, lane(2.5, 1, stroke)], [18 - h, lane(2.5, 1, stroke)], [18 - h, g, 0]],
  }
}
const knob = dot(14, 12.5)

export default ({ radius, stroke }) => {
  const { floor, panel } = parts(stroke)
  return [
    floor,
    rounded(panel, Math.min(radius, 1.5), false),
    knob,
  ]
}

// 实心：门板一块（底下两个角贴着地面线，不收圆角），门把手挖成圆点（尖角模式下也是圆的）；地面线照旧是线
export const fill = ({ radius, stroke }) => {
  const { floor, panel } = parts(stroke)
  return [
    solid(rounded(panel, Math.min(radius, 1.5))),
    knock({ ...knob, round: true }),
    floor,
  ]
}
