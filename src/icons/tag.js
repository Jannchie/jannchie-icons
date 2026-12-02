import { circle, lane } from '../geometry'
import { hole, solid } from '../solid'
import { tagDiagonal } from '../tag'

// 标签：左上方角的斜放标签 + 穿孔
// 外缘四周各放出 0.5：左边、顶边从 3 挪到 2.5，尾边两端的方角从 22.14 挪到 22.64（常规圆角下墨迹约到 21.5，和左上的 2.5 对称；
// 尖角模式下方角顶到 22.64，离画布边 1.36——再放大就过 1.5 太多了）。穿孔跟着挪到 (7.75, 7.75)、半径 1.25 → 1.5
// 左边、顶边的外缘在 2.5，按里缘固定（见 geometry.js 的 lane：细字重下中心线落在 3.5）；两条长边保持 45°
const outer = (stroke) => {
  const o = lane(2.5, 1, stroke) - stroke / 2
  return [[o, o], [10.14 + o, o], [22.64, 12.5], [12.5, 22.64], [o, 10.14 + o]]
}
const punch = circle(7.75, 7.75, 1.5)

export default ({ radius, stroke }) => [
  tagDiagonal(stroke, radius, outer(stroke)),
  punch,
]

// 实心：标签一块，穿孔挖空
export const fill = ({ radius, stroke }) => [solid(tagDiagonal(stroke, radius, outer(stroke))), hole(punch)]
