import { lane, rounded } from '../geometry'
import { doorway, ground, groundLine, opening } from '../scene'
import { knock, solid } from '../solid'

// 医院：平顶，正中十字
// 墙外缘 3–21（18 宽），楼顶外缘 2.5（高 19.5 = 16px 的 13 像素）；十字中心 (12, 9.5)、臂长 3；门外缘 9–15、顶 16
const body = (stroke) => {
  const h = stroke / 2
  const g = ground(stroke)
  return [[3 + h, g, 0], [3 + h, lane(2.5, 1, stroke)], [21 - h, lane(2.5, 1, stroke)], [21 - h, g, 0]]
}
const plus = ['M12 6.5V12.5', 'M9 9.5H15']

export default ({ radius, stroke }) => [
  groundLine(stroke),
  rounded(body(stroke), radius, false),
  ...plus,
  rounded(opening(9, 15, 16, stroke), radius, false),
]

// 实心：楼身一块（底下两个角贴着地平线，不收圆角），十字挖空，门挖空；地平线最后画
export const fill = ({ radius, stroke }) => [
  solid(rounded(body(stroke), radius)),
  knock(plus),
  doorway(9, 15, 16, radius, stroke),
  groundLine(stroke),
]
