import { rounded } from '../geometry'
import { knock, solid } from '../solid'
import { rotate } from '../transform'

// 画笔（平头）：细笔杆 + 金属箍 + 略微张开、底边平直的刷毛，先竖直画，再顺时针转 30°（和 pen、edit 同一个角度）
// 原造型放大约 1.12 倍：笔杆宽 2 → 2.5，金属箍宽 5 → 6，刷毛底宽 6 → 7，全长 18 → 19.5；中轴 x = C、顶 y = T，转完后墨迹居中
const [C, T] = [12.55, 1.3]
const turn = d => rotate(d, 30)
const parts = radius => [
  rounded([[C - 1.25, T], [C + 1.25, T], [C + 1.25, T + 8.75], [C - 1.25, T + 8.75]], 1),
  rounded([[C - 3, T + 8.75], [C + 3, T + 8.75], [C + 3, T + 12.25], [C - 3, T + 12.25]], Math.min(radius, 1)),
]
const bristles = [[C - 3, T + 12.25], [C - 3.5, T + 19.5], [C + 3.5, T + 19.5], [C + 3, T + 12.25]]

export default ({ radius }) => [
  ...parts(radius).map(turn),
  turn(rounded(bristles, Math.min(radius, 1), false)),
]

// 实心：笔杆、金属箍、刷毛各一块，笔杆和箍之间挖开一道缝；箍和刷毛连成一块
export const fill = ({ radius }) => [
  solid([...parts(radius).map(turn), turn(rounded(bristles, Math.min(radius, 1)))]),
  knock(turn(`M${C - 4.5} ${T + 8.75}H${C + 4.5}`)),
]
