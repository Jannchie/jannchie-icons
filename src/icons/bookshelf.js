import { frame } from '../geometry'

// 书架：柜框墨迹 3–21 × 2.25–21.75（线宽变粗往里长；高 19.5 = 16px 下 13 像素，隔板正好在正中一行），
// 上下两格各 5 像素高；每格里只立着两本书（竖线，都落在格子的底板上，一高一矮），上格靠左、下格靠右
// 书和书隔 4.5（16px 下隔 2 像素），不再画斜靠的书：斜线在小格子里糊成灰块，线脚还在底板上留一截毛刺
const UPPER = [[6.75, 6], [11.25, 7.5]]
const LOWER = [[12.75, 16.5], [17.25, 15]]

export default ({ radius, stroke }) => {
  const h = stroke / 2
  return [
    frame(stroke, Math.min(radius, 2), [3, 2.25, 21, 21.75]),
    `M${3 + h} 12H${21 - h}`,
    ...UPPER.map(([x, top]) => `M${x} ${top}V12`),
    ...LOWER.map(([x, top]) => `M${x} ${top}V${21.75 - h}`),
  ]
}
