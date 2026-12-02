import { crisp, rounded } from '../geometry'
import { arrow } from '../media'

// 导出：左侧开口朝右的方框 + 从框里伸出去的箭头。墨迹 18 见方（3–21）：
// 方框外缘上 3、下 21、左 3（线宽往里长），右边在 14.5、开口 7.5–16.5；箭头尖的墨迹到 21，两翼 3 → 3.5（离方框开口的两个线头约 1）
export default ({ radius, stroke }) => {
  const h = stroke / 2
  return [
    rounded([[14.5, 7.5], [14.5, 3 + h], [3 + h, 3 + h], [3 + h, 21 - h], [14.5, 21 - h], [14.5, 16.5]], Math.min(radius, 2), false),
    `M9 12H${21.2 - h}`,
    rounded(arrow(21.2 - h, 12, 'right', 3.5), crisp(radius), false),
  ]
}
