import { through } from '../geometry'
import { ground } from '../scene'
import { knock, solid } from '../solid'

// 龟：侧面，朝左，和蜗牛同一套画法：半圆龟壳（圆心 (13.25, 16.5)、半径 7，顶 9.5）里一道同心小弧，
// 两道沿半径方向的短线把壳分成几块甲片；壳下一条贯通的身体线（16.5）：右端伸出壳外当短尾（墨迹到 22），
// 左端像蜗牛的脖子一样微微弯起，不画头；两条短腿从身体线垂直落到地平线（墨迹底边贴 22）
const shell = 'M6.25 16.5A7 7 0 0 1 20.25 16.5Z'
const ring = 'M9.75 16.5A3.5 3.5 0 0 1 16.75 16.5'
// 两道短线：从小弧到壳，方向和水平成 55°
const seams = [[[11.242, 13.633], [9.235, 10.766]], [[15.258, 13.633], [17.265, 10.766]]]
const lines = stroke => [
  `M${22 - stroke / 2} 16.5H6.25C4.5 16.5 3.25 15.25 2.75 13`,
  `M9.5 16.5V${ground(stroke)}`,
  `M17.5 16.5V${ground(stroke)}`,
]

export default ({ stroke }) => [
  shell,
  ring,
  seams.map(([a, b]) => through(a, b, 0)).join(''),
  ...lines(stroke),
]

// 实心：龟壳一块，挖掉同心小弧和两道短线（分成几块甲片）；短线沿半径方向穿出壳外 1.5（停在壳的中心线上时圆头只擦到外缘、留一层发丝）；
// 身体线、腿最后画，不被挖断
export const fill = ({ stroke }) => [
  solid(shell),
  knock([ring, ...seams.map(([a, b]) => through(a, b, 0, 1.5))]),
  ...lines(stroke),
]
