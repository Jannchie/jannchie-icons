import { rounded } from '../geometry'
import { rotate } from '../transform'

// 断开链接：两个链环上下分开，中间两侧各一道断裂短线；和 link 同样先竖直画再顺时针转 45°
// 环和 link 一样宽（8、两头半径 4），两头也伸到离中心 11.5（四边墨迹离边约 2）；两环之间空 3（粗字重下墨迹还隔着 1），各高 10
const ring = cy => rounded([[8, cy - 5], [16, cy - 5], [16, cy + 5], [8, cy + 5]], 4)

export default () => [
  rotate(ring(5.5), 45),
  rotate(ring(18.5), 45),
  rotate('M5.5 12L7.5 12', 45),
  rotate('M16.5 12L18.5 12', 45),
]
