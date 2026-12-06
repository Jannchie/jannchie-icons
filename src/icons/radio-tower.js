import { crisp, rounded } from '../geometry'
import { dot } from '../scene'
import { solid } from '../solid'

// 信号塔：顶上一个发射点 (12, 7.25) + 左右各两道 ±45° 的信号弧（半径 3.5 / 6.5）+ 下面闭合的三角塔身（顶 10.75、底边墨迹外缘落在 22、底宽 10）
// 外圈信号弧的上端墨迹离画布顶 1.9；塔底外缘固定在 22，线宽往里长（常规字重下底边中心线 21.25）
// 塔身顶角约 51°：底宽 8 时只有约 41°，粗字重下塔身被线宽填满
const [cx, cy] = [12, 7.25]
const tower = (radius, stroke) => rounded([[12, 10.75, crisp(radius)], [17, 22 - stroke / 2], [7, 22 - stroke / 2]], Math.min(radius, 1))
const wave = (r, s) => {
  const d = r * Math.SQRT1_2
  return `M${cx + s * d} ${cy - d}A${r} ${r} 0 0 ${s > 0 ? 1 : 0} ${cx + s * d} ${cy + d}`
}
export default ({ radius, stroke }) => [
  dot(cx, cy, 3),
  wave(3.5, 1),
  wave(6.5, 1),
  wave(3.5, -1),
  wave(6.5, -1),
  tower(radius, stroke),
]

// 实心：塔身填实，发射点、信号弧照旧
export const fill = ({ radius, stroke }) => [
  dot(cx, cy, 3),
  wave(3.5, 1),
  wave(6.5, 1),
  wave(3.5, -1),
  wave(6.5, -1),
  solid(tower(radius, stroke)),
]
