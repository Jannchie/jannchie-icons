import { crisp, rounded } from '../geometry'
import { doorway, ground, groundLine, opening } from '../scene'
import { solid } from '../solid'

// 工厂：两段 30° 锯齿屋顶，门居中；锯齿的角不随全局圆角
// 墙外缘 3–21（18 宽），中间那道竖边在 12；屋顶低处外缘 7，高处约 3（墨迹离上边约 2）；门外缘 9–15、顶 13
const body = (radius, stroke) => {
  const h = stroke / 2
  const g = ground(stroke)
  const [left, right, mid] = [3 + h, 21 - h, 12]
  const low = 7 + h
  const high = low - (mid - left) * Math.tan(Math.PI / 6)
  return [
    [left, g, 0],
    [left, low],
    [mid, high, crisp(radius)],
    [mid, low, crisp(radius)],
    [right, high, crisp(radius)],
    [right, g, 0],
  ]
}

export default ({ radius, stroke }) => [
  groundLine(stroke),
  rounded(body(radius, stroke), radius, false),
  rounded(opening(9, 15, 13, stroke), radius, false),
]

// 实心：厂房一块（底下两个角贴着地平线，不收圆角），门挖空（洞外扩半个线宽后是门框的中心线）；地平线最后画
export const fill = ({ radius, stroke }) => [
  solid(rounded(body(radius, stroke), radius)),
  doorway(9, 15, 13, radius, stroke),
  groundLine(stroke),
]
