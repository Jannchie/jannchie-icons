import { crisp, rounded } from '../geometry'
import { arrow } from '../media'

// 登录：箭头从左边进入右侧的门框。墨迹 18 见方（3–21，原来 17 × 17.5）：
// 门框外缘上 3、下 21、右 21（线宽往里长）；箭杆从外缘 3 伸到 14，箭头两翼 3.5 → 4
export default ({ radius, stroke }) => {
  const h = stroke / 2
  return [
    rounded([[14, 3 + h], [21 - h, 3 + h], [21 - h, 21 - h], [14, 21 - h]], Math.min(radius, 2), false),
    `M${3 + h} 12H14`,
    rounded(arrow(14, 12, 'right', 4), crisp(radius), false),
  ]
}
