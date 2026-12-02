import { circle, crisp, rounded } from '../geometry'
import { hole, knock, solid } from '../solid'
import { rotate, scale } from '../transform'

// 钢笔工具（矢量）：原造型以画布中心放大 K 倍（造型不变）。先竖直画一个笔尖——尖 (12, 0.75)，两肩 (6.5, 9.75) / (17.5, 9.75)，
// 收到底边 8.5–15.5（y = 13.75）；尖到中间小圆（圆心 (12, 9.25)、半径 1.5）一道切缝；底下一块握把（8–16 × 16.25–19.75）——
// 再逆时针转 45°，笔尖朝左上；竖画时整体比居中位置上移 1.25，转完后墨迹在对角线上居中
const K = 1.12
const place = d => rotate(scale(d, K), -45)
const nib = radius => rounded([[12, 0.75, crisp(radius)], [17.5, 9.75], [15.5, 13.75], [8.5, 13.75], [6.5, 9.75]], Math.min(radius, 1.5) / K)
const grip = radius => rounded([[8, 16.25], [16, 16.25], [16, 19.75], [8, 19.75]], Math.min(radius, 1) / K)

export default ({ radius }) => [
  nib(radius),
  'M12 0.75V7.75',
  circle(12, 9.25, 1.5),
  grip(radius),
].map(place)

// 实心：笔尖、握把各一块；笔尖挖掉切缝（从尖上开口）和中间的小圆孔（孔和描边版小圆的外缘一样大）
export const fill = ({ radius }) => [
  solid([nib(radius), grip(radius)]),
  knock('M12 0.75V7.75'),
  hole(circle(12, 9.25, 1.5)),
].flat().map(p => ({ ...p, d: place(p.d) }))
