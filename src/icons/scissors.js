import { circle } from '../geometry'

// 剪切：左侧两个圆环，两片刀刃从圆环边缘以 45° 交叉伸向右侧
// 原造型放大：圆环半径 2.75 → 3（圆心 (6.25, 6.25) / (6.25, 17.75)），刀尖伸到 (21, 3) / (21, 21)；四边墨迹离边 2.25–2.5
const r = 3
const edge = r * Math.SQRT1_2
export default () => [
  circle(6.25, 6.25, r),
  circle(6.25, 17.75, r),
  `M${6.25 + edge} ${6.25 + edge}L21 21`,
  `M${6.25 + edge} ${17.75 - edge}L21 3`,
]
