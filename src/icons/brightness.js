import { circle } from '../geometry'
import { dot } from '../scene'
import { solid } from '../solid'

// 亮度：圆 + 8 个点（区别于 sun 的线条光芒）
// 圆半径 4.5 → 5，点从离中心 7.75 挪到 8.75：四边墨迹离边 2.25，和 sun 一样大
const rays = Array.from({ length: 8 }, (_, i) => {
  const a = i * Math.PI / 4
  return dot(+(12 + 8.75 * Math.cos(a)).toFixed(3), +(12 + 8.75 * Math.sin(a)).toFixed(3))
})

export default () => [circle(12, 12, 5), ...rays]

// 实心：中间的圆填实，8 个点照旧、尖角模式下也是圆点（实心圆配一圈方块读成齿轮）
export const fill = () => [solid(circle(12, 12, 5)), ...rays.map(r => ({ ...r, round: true }))]
