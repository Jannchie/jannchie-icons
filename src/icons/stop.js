import { lane, rounded } from '../geometry'
import { solid } from '../solid'

// 停止：方块，外缘 4.5–19.5（15 见方 = 16px 的 10 像素，原来 12.5 见方）
const box = (radius, stroke) => {
  const [a, b] = [lane(4.5, 1, stroke), lane(19.5, -1, stroke)]
  return rounded([[a, a], [b, a], [b, b], [a, b]], radius)
}

export default ({ radius, stroke }) => [box(radius, stroke)]

export const fill = ({ radius, stroke }) => [solid(box(radius, stroke))]
