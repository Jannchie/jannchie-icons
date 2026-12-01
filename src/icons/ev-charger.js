import { rounded } from '../geometry'
import { ground, groundLine, lane } from '../scene'
import { hole, solid } from '../solid'

// 充电桩：桩身 4.5–14.5 立在地平线上、顶的外缘 2.5，桩身中间一道闪电（闭合）；
// 充电线从桩身右侧垂直伸出，往下绕到右边的插头（19.5），再竖直往上——和 fuel 同一套外形
const post = stroke => [[4.5, ground(stroke)], [4.5, lane(2.5, 1, stroke)], [14.5, lane(2.5, 1, stroke)], [14.5, ground(stroke)]]
const bolt = radius => rounded([[10.5, 6], [7.5, 11.5], [10, 11.5], [9, 16], [12, 10.5], [9.5, 10.5]], Math.min(radius, 0.5))
const cable = radius => rounded([[14.5, 11.5], [16.5, 11.5], [16.5, 16.5], [19.5, 16.5], [19.5, 7.5], [17.5, 5.5]], Math.min(radius, 1.5), false)

export default ({ radius, stroke }) => [
  groundLine(stroke),
  rounded(post(stroke), Math.min(radius, 1.5), false),
  bolt(radius),
  cable(radius),
]

// 实心：桩身一块，闪电挖空（洞是描边版闪电墨迹的外形）；充电线和地平线照旧是线
export const fill = ({ radius, stroke }) => [
  solid(rounded(post(stroke), Math.min(radius, 1.5))),
  hole(bolt(radius)),
  cable(radius),
  groundLine(stroke),
]
