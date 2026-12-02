import { rounded } from '../geometry'
import { knock, solid } from '../solid'
import { rotate } from '../transform'

// 橡皮擦：胖方块 + 中间一道分隔线，先竖直画，再顺时针转 30°
// 9 × 16 → 10 × 16.5（7–17 × 3.75–20.25）：转完后上下墨迹离边约 2.4、左右约 3.4（原来 2.8 / 4.1）；圆角 0 时四个方角伸到约 1.5
const [l, r, t, b] = [7, 17, 3.75, 20.25]
const block = radius => rotate(rounded([[l, t], [r, t], [r, b], [l, b]], Math.min(radius, 2)), 30)
const seam = 13

export default ({ radius }) => [
  block(radius),
  rotate(`M${l} ${seam}H${r}`, 30),
]

// 实心：橡皮一块，挖掉中间的分隔线（分成上下两截）；分隔线两端横着穿出两侧（停在侧边中线上的线帽只擦到外缘，留一道细桥）
export const fill = ({ radius, stroke }) => [
  solid(block(radius)),
  knock(rotate(`M${l - stroke} ${seam}H${r + stroke}`, 30)),
]
