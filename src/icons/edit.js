import { crisp, rounded } from '../geometry'
import { knock, solid } from '../solid'
import { rotate } from '../transform'

// 编辑：先画一支竖直的铅笔（笔尖朝下、上端一道橡皮分隔线），再顺时针转 30°，与水平成 60°，和 pen、斜放的曲别针同角度
// 和 pen 一样粗细：笔杆宽 5 → 6，全长 17.5 → 20.25（笔尖从顶下 15.5 收到 20.25；铅笔顶上是小圆角，比 pen 短一点，转完后上下的留白才一样）；橡皮分隔线在顶下 4
// 笔杆中轴 x = C、顶 y = T，转完后墨迹上下左右居中
const [C, T] = [11.4, 3]
const pencil = radius => rotate(rounded([[C, T + 20.25, crisp(radius)], [C - 3, T + 15.5], [C - 3, T], [C + 3, T], [C + 3, T + 15.5]], Math.min(radius, 1)), 30)

export default ({ radius }) => [
  pencil(radius),
  rotate(`M${C - 3} ${T + 4}H${C + 3}`, 30),
]

// 实心：铅笔一块，挖掉橡皮分隔线（橡皮头分成单独一截）；分隔线两端横着穿出笔杆两侧（停在笔杆中线上的线帽只擦到外缘，留一道细桥）
export const fill = ({ radius, stroke }) => [
  solid(pencil(radius)),
  knock(rotate(`M${C - 3 - stroke} ${T + 4}H${C + 3 + stroke}`, 30)),
]
