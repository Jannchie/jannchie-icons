import { GAP } from '../clearance'
import { clip } from '../clip'
import { rounded } from '../geometry'
import { rotate } from '../transform'

// 链接：两个 8 × 13 的圆角长环上下交叠 3，像锁链一样互相套住：
// 左边的交叉点上环在前、下环断开；右边的交叉点下环在前、上环断开。先竖直画，再顺时针转 45°
// 斜 45° 放：转 30° 时图标是竖长的，上下贴到 2 了左右还空着 4 以上；45° 时四边墨迹离边都约 2（圆头）
// unlink 用同样宽的环、同样的角度和总长
const [a, b] = [7, 17] // 上环、下环中心 y
const [W, H, R] = [4, 6.5, 4] // 环的半宽、半高、两头的半径
const ring = cy => rounded([[12 - W, cy - H], [12 + W, cy - H], [12 + W, cy + H], [12 - W, cy + H]], R)

// 上环底部半圆（圆心 ca）与下环顶部半圆（圆心 cb）的两个交点
const [ca, cb] = [a + H - R, b - H + R]
const h = Math.sqrt(R * R - ((cb - ca) / 2) ** 2)
const mid = (ca + cb) / 2
const left = [12 - h, mid]
const right = [12 + h, mid]
// 交点处沿某个环的切线方向取一小段，作为只在这一处起作用的「刀」
const blade = (p, center) => {
  const [rx, ry] = [p[0] - 12, p[1] - center]
  const len = Math.hypot(rx, ry)
  const [tx, ty] = [-ry / len * 1.5, rx / len * 1.5]
  return `M${p[0] - tx} ${p[1] - ty}L${p[0] + tx} ${p[1] + ty}`
}

export default ({ stroke }) => {
  const g = GAP + stroke
  const top = clip(ring(a), [blade(right, cb)], g) // 右交点：下环在前，上环断开
  const bottom = clip(ring(b), [blade(left, ca)], g) // 左交点：上环在前，下环断开
  return [rotate(top, 45), rotate(bottom, 45)]
}
