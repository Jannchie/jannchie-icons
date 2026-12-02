import { rounded } from '../geometry'
import { triangle } from '../media'
import { solid } from '../solid'

// 下一首：三角 + 竖线，墨迹 18 × 15（3–21 × 4.5–19.5，原来 14.5 × 13.5）
// 三角的竖直底边高 15、外缘在 3；竖线外缘在 21，两头的墨迹和三角一样高
const H = 15
const parts = (radius, stroke) => [
  rounded(triangle(3 + stroke / 2, H), radius),
  `M${21 - stroke / 2} ${12 - H / 2 + 0.75}V${12 + H / 2 - 0.75}`,
]

export default ({ radius, stroke }) => parts(radius, stroke)

export const fill = ({ radius, stroke }) => {
  const [tri, bar] = parts(radius, stroke)
  return [solid(tri), bar]
}
