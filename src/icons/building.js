import { rounded } from '../geometry'
import { doorway, dot, ground, groundLine, lane, opening } from '../scene'
import { knock, solid } from '../solid'

// 办公楼：窄高平顶，两列窗点
// 墙外缘 4.5–19.5（15 宽 = 16px 的 10 像素），楼顶外缘 2.5（高 19.5 = 13 像素）；
// 两列窗点（x 9.75 / 14.25，对着门的两条边）三排（6.5 起、行距 3.5）；门外缘 9–15、顶 16
const body = (stroke) => {
  const g = ground(stroke)
  return [[lane(4.5, 1, stroke), g, 0], [lane(4.5, 1, stroke), lane(2.5, 1, stroke)], [lane(19.5, -1, stroke), lane(2.5, 1, stroke)], [lane(19.5, -1, stroke), g, 0]]
}
const windows = [6.5, 10, 13.5].flatMap(y => [dot(9.75, y), dot(14.25, y)])

export default ({ radius, stroke }) => [
  groundLine(stroke),
  rounded(body(stroke), radius, false),
  ...windows,
  rounded(opening(9, 15, 16, stroke), radius, false),
]

// 实心：楼身一块（底下两个角贴着地平线，不收圆角），窗点挖成圆点（尖角模式下也是圆的；粗字重下不再放大，免得点和点之间只剩细条），门挖空；地平线最后画
export const fill = ({ radius, stroke }) => [
  solid(rounded(body(stroke), radius)),
  knock(windows.map(w => ({ ...w, round: true, eye: true }))),
  doorway(9, 15, 16, radius, stroke),
  groundLine(stroke),
]
