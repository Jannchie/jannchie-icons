import { knock, solid } from '../solid'
import { gauge } from '../symbols'

// 计速器：symbols 的 gauge 放大到圆弧半径 9（k = 9 / 3.5），和 clock、globe 同一个圆，左右墨迹离边 2.25；
// 底部开口，按外框垂直居中后上下离边约 3.6
const K = 9 / 3.5

export default ({ radius }) => gauge([12, 12], K, radius)

// 实心：270° 的表盘弧沿底下的开口拉一道弦封口成一块，指针挖空
export const fill = ({ radius }) => {
  const [arc, needle] = gauge([12, 12], K, radius)
  return [solid(`${arc}Z`), knock(needle)]
}
