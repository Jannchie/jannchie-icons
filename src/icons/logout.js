import { crisp, rounded } from '../geometry'
import { arrow } from '../media'

// 登出：箭头从左侧门框往右出去。墨迹 18 见方（3–21）：
// 门框外缘上 3、下 21、左 3（线宽往里长）；箭头尖的墨迹到 21，两翼 3.5 → 4
export default ({ radius, stroke }) => {
  const h = stroke / 2
  return [
    rounded([[10, 3 + h], [3 + h, 3 + h], [3 + h, 21 - h], [10, 21 - h]], Math.min(radius, 2), false),
    `M10 12H${21.2 - h}`,
    rounded(arrow(21.2 - h, 12, 'right', 4), crisp(radius), false),
  ]
}
