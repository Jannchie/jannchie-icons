import { rounded } from '../geometry'
import { triangle } from '../media'
import { solid } from '../solid'

// 上一首：下一首的镜像（墨迹 3–21 × 4.5–19.5）
const H = 15
const parts = (radius, stroke) => [
  rounded(triangle(21 - stroke / 2, H, -1), radius),
  `M${3 + stroke / 2} ${12 - H / 2 + 0.75}V${12 + H / 2 - 0.75}`,
]

export default ({ radius, stroke }) => parts(radius, stroke)

export const fill = ({ radius, stroke }) => {
  const [tri, bar] = parts(radius, stroke)
  return [solid(tri), bar]
}
