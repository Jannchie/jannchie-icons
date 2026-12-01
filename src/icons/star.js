import { rounded } from '../geometry'
import { solid } from '../solid'

// 收藏：五角星，内外半径比 0.48（比标准 0.382 胖，角更钝），尖角的圆角放宽一倍让角尖真正圆起来
// 不用 symbols 的 star 放大：那个写法圆角越大星越小——圆角把五个尖削掉一截（圆角 2 时弧顶离星心只有外半径的 0.78），默认圆角下四边都空着。
// 这里固定的是「尖角弧顶到星心的距离」A：半径 rho 的弧会把尖削掉 rho · (1 / sin θ − 1)（θ 是尖角的半角），
// 就把整颗星放大这么多补回来——各档圆角下墨迹外框一样大（左右离边约 1.9、上下约 2.3），只是角的圆润程度不同
const A = 9.75
const Q = 0.48
const C36 = Math.cos(Math.PI / 5)
const THETA = Math.atan(Q * Math.sin(Math.PI / 5) / (1 - Q * C36))

// 十个顶点（尖、内角交替，从顶尖顺时针）：尖带自己的圆角参数，内角用 inner。star-half 用同一组顶点
export function starPoints(radius) {
  const t = Math.min(radius * 2, 3) // 尖角上切点到顶点的距离
  const rho = t * Math.tan(THETA)
  const R = A + rho * (1 / Math.sin(THETA) - 1)
  // 按墨迹外框垂直居中：上沿是顶尖的弧顶，下沿是下面两个尖的弧的最低点
  const cy = 12 + (A - (A - rho) * C36 - rho) / 2
  const points = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + i * Math.PI / 5
    const d = i % 2 ? R * Q : R
    return i % 2 ? [12 + Math.cos(a) * d, cy + Math.sin(a) * d] : [12 + Math.cos(a) * d, cy + Math.sin(a) * d, t]
  })
  return { points, inner: Math.min(radius, 1.8) }
}

const shape = (radius) => {
  const { points, inner } = starPoints(radius)
  return rounded(points, inner)
}

export default ({ radius }) => [shape(radius)]

export const fill = ({ radius }) => solid([shape(radius)])
