import { rounded } from '../geometry'
import { solid } from '../solid'

// 筛选：漏斗
// 漏斗口外缘在 y 3，两个尖角伸到 x 2.5 / 21.5（锐角做完圆角后墨迹离边约 2.6，圆角 0 时 1.75）；
// 漏斗颈外缘 x 9 / 15（NECK，宽 6 = 16px 的 4 像素），线宽往里长：常规字重下两条竖边 9.75 / 14.25、内腔 3 = 16px 的 2 像素
// （原来 3 宽的颈内腔只有 1 像素，是一条缝）；细字重下竖边在 9.5 / 14.5，落在 .5 上
// 斜边 45°：从尖角到颈口横竖走得一样多；出口按 1 : 2 斜切，底在 21
// filter-off 的实心版按 NECK 切
export const NECK = [9, 15]
const shape = (radius, stroke) => {
  const h = stroke / 2
  const y = 3 + h
  const [l, r] = [NECK[0] + h, NECK[1] - h]
  const n = y + 21.5 - r
  return rounded([[2.5, y], [21.5, y], [r, n], [r, 21], [l, 21 - (r - l) / 2], [l, n]], Math.min(radius, 1.5))
}

export default ({ radius, stroke }) => [shape(radius, stroke)]

// 实心：整个漏斗
export const fill = ({ radius, stroke }) => [solid(shape(radius, stroke))]
