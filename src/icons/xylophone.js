import { crisp, rounded } from '../geometry'
import { dot, eye } from '../scene'
import { knock, tile } from '../solid'

// 木琴：上面一排三根竖着的琴键（每根墨迹宽 4.5、相邻两根隔 3：16px 下 3 像素的键、2 像素的缝），
// 从左到右一根比一根短、上下对称地收（中心都在 y 9，每根上下各收 1.5）；下面斜躺着一根琴槌（杆 + 右端的圆头，右端抬高 1.5：16px 下只差一个像素）
// 整体 19.5 见方（2.25–21.75，16px 下 13 像素），线宽变粗往里长
// 旧版是四根宽 3.5 的琴键隔 1.5：16px 下每根键两个多像素、缝一个像素，边都压在像素中间，有一根整根发灰
const BARS = [[2.25, 2.25, 15.75], [9.75, 3.75, 14.25], [17.25, 5.25, 12.75]]
const bars = (radius, stroke) => {
  const h = stroke / 2
  return BARS.map(([x, y0, y1]) => rounded([[x + h, y0 + h], [x + 4.5 - h, y0 + h], [x + 4.5 - h, y1 - h], [x + h, y1 - h]], crisp(radius)))
}
const stick = stroke => `M${2.25 + stroke / 2} 20.25L16.5 18.75`
const head = dot(19.5, 18.75, 4.5)

export default ({ radius, stroke }) => [...bars(radius, stroke), stick(stroke), head]

// 实心：琴键填实，每根上下各挖一颗固定钉的圆孔（离两头 1.5）；琴槌的杆照旧是线，圆头是实心圆点
export const fill = ({ radius, stroke }) => [
  ...BARS.map(([x, y0, y1]) => tile([x, y0, x + 4.5, y1], Math.min(radius, 0.75))),
  knock(BARS.flatMap(([x, y0, y1]) => [eye(x + 2.25, y0 + 2.25, 1.5), eye(x + 2.25, y1 - 2.25, 1.5)])),
  stick(stroke),
  { ...head, round: true },
]
