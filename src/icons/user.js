import { circle } from '../geometry'
import { solid } from '../solid'

// 用户：圆头 + 肩膀弧线，18 × 20（同 calendar、trash 的外框）。外缘固定、线宽往里长：
// 头的外缘直径 10.5（圆心 (12, 7.25)，16px 下 7 像素），顶 2；肩膀是半个椭圆，外缘 3–21、顶 14、底 22；头和肩之间墨迹留 1.5
// 带角标的 user-* 变体用的是另一个往左挪的小人（src/user.js 的 figure），要给角标让位，比这个小
const head = stroke => circle(12, 7.25, 5.25 - stroke / 2)
const shoulders = (stroke) => {
  const h = stroke / 2
  return `M${3 + h} ${22 - h}A${9 - h} ${8 - stroke} 0 0 1 ${21 - h} ${22 - h}`
}

export default ({ stroke }) => [head(stroke), shoulders(stroke)]

// 实心：圆头 + 封口的肩膀
export const fill = ({ stroke }) => [solid(head(stroke)), solid(`${shoulders(stroke)}Z`)]
