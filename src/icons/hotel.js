import { rounded } from '../geometry'
import { doorway, dot, ground, groundLine, lane, opening } from '../scene'
import { knock, solid } from '../solid'

// 酒店：高楼，楼顶招牌上一个 H，下面一排窗点，门居中
// 墙外缘 4.5–19.5（15 宽），楼顶外缘 2.5；H 5 宽 6 高（9.5–14.5 × 6.5–12.5）；窗点一排三个（直径 1.5，夹在 H 和门之间）；门外缘 9–15、顶 16
const body = (stroke) => {
  const g = ground(stroke)
  return [[lane(4.5, 1, stroke), g, 0], [lane(4.5, 1, stroke), lane(2.5, 1, stroke)], [lane(19.5, -1, stroke), lane(2.5, 1, stroke)], [lane(19.5, -1, stroke), g, 0]]
}
const sign = ['M9.5 6.5V12.5', 'M14.5 6.5V12.5', 'M9.5 9.5H14.5']
const windows = [8.25, 12, 15.75].map(x => dot(x, 14.6, 1.5))

export default ({ radius, stroke }) => [
  groundLine(stroke),
  rounded(body(stroke), radius, false),
  ...sign,
  ...windows,
  rounded(opening(9, 15, 16, stroke), radius, false),
]

// 实心：楼身一块（底下两个角贴着地平线，不收圆角），H 和窗点挖空（窗点在尖角模式下也是圆的，粗字重下不再放大，免得点和点之间只剩细条），门挖空；地平线最后画
export const fill = ({ radius, stroke }) => [
  solid(rounded(body(stroke), radius)),
  knock([...sign, ...windows.map(w => ({ ...w, round: true, eye: true }))]),
  doorway(9, 15, 16, radius, stroke),
  groundLine(stroke),
]
