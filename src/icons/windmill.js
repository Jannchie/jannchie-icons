import { GAP } from '../clearance'
import { crisp, rounded } from '../geometry'
import { doorway, ground, groundLine, opening } from '../scene'
import { clear, solid } from '../solid'

// 风车：向上收分的塔身，塔顶上方四片叶片交叉成 X；下面两片挡在塔前，把塔顶两角切开；塔身的斜角不随全局圆角
// 塔脚外缘 6–18，收到 12.5 处宽 5.5；轮毂 (12, 9)，叶尖离轮毂横竖各 6.5（上面两个叶尖的墨迹离上边 1.75）；门外缘 9.75–14.25、顶 16
const hub = [12, 9]
const reach = 6.5 // 叶尖到轮毂的水平 / 竖直距离
const knife = d => ({ d, cut: true, gap: 0.75 })
const tower = (radius, stroke) => {
  const h = stroke / 2
  return [[6 + h, ground(stroke)], [9.25, 12.5, crisp(radius)], [14.75, 12.5, crisp(radius)], [18 - h, ground(stroke)]]
}
const blades = [
  `M${hub[0] - reach} ${hub[1] - reach}L${hub[0] + reach} ${hub[1] + reach}`,
  `M${hub[0] + reach} ${hub[1] - reach}L${hub[0] - reach} ${hub[1] + reach}`,
]

export default ({ radius, stroke }) => [
  groundLine(stroke),
  rounded(tower(radius, stroke), radius, false),
  ...blades.map(knife),
  rounded(opening(9.75, 14.25, 16, stroke), radius, false),
]

// 实心：塔身填实，门挖空（洞外扩半个线宽后正好是描边版门框的中心线）；叶片在前面、四周在塔身上让出 GAP 的缝，
// 地平线最后画，门洞不切断它
export const fill = ({ radius, stroke }) => [
  solid(rounded(tower(radius, stroke), radius)),
  doorway(9.75, 14.25, 16, radius, stroke),
  clear(blades, GAP),
  ...blades,
  groundLine(stroke),
]
