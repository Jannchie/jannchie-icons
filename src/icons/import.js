import { crisp, rounded } from '../geometry'
import { arrow } from '../media'

// 导入：右侧开口朝左的方框 + 从左边伸进框里的箭头（export 的搭档，一起放大）。墨迹 18 见方（3–21）：
// 方框外缘上 3、下 21、右 21（线宽往里长），左边在 8.5、开口 7.5–16.5（离箭头两翼 3，粗字重下也不挤）；箭杆从外缘 3 伸到 15，两翼 3 → 3.5
export default ({ radius, stroke }) => {
  const h = stroke / 2
  return [
    rounded([[8.5, 7.5], [8.5, 3 + h], [21 - h, 3 + h], [21 - h, 21 - h], [8.5, 21 - h], [8.5, 16.5]], Math.min(radius, 2), false),
    `M${3 + h} 12H15`,
    rounded(arrow(15, 12, 'right', 3.5), crisp(radius), false),
  ]
}
