import { rounded } from '../geometry'
import { knock, solid } from '../solid'
import { rotate } from '../transform'

// 笔（圆珠笔）：笔身 + 笔帽分界线 + 侧面的笔夹 + 锥形笔尖。笔夹是和铅笔（edit）区分开的关键特征。
// 先竖直画（笔尖朝下；笔身中轴 x = C、宽 6，顶 y = T，全长 21），再顺时针转 30°（与水平成 60°），和 edit、斜放的曲别针、纸飞机同一个角度
// 笔帽分界线在顶下 6，笔尖从顶下 16 收到 21；笔夹在右侧（伸出 2.5、长 8）
// 竖画时故意偏左下（笔夹在右侧），转完后墨迹上下左右居中：上下离边约 2.2（圆角 0 时方角和笔尖伸到约 1.4），左右约 3.9
const [C, T] = [10.65, 3.2]
const r30 = d => rotate(d, 30)
// 笔尖分界线的两端接在 T + 16 的两个拐角上：这两个角不做圆角（半径 0），线头正好落在顶点，不会悬在被圆角切进去的轮廓外面
const body = radius => r30(rounded([[C - 3, T], [C + 3, T], [C + 3, T + 16, 0], [C, T + 21], [C - 3, T + 16, 0]], Math.min(radius, 2)))
const clipLine = r30(`M${C + 3} ${T + 1.25}H${C + 5.5}V${T + 9.25}`)

export default ({ radius }) => [
  body(radius),
  r30(`M${C - 3} ${T + 16}H${C + 3}`),
  r30(`M${C - 3} ${T + 6}H${C + 3}`),
  clipLine,
]

// 实心：笔身一块，挖掉笔帽分界线和笔尖分界线（分成笔帽、笔杆、笔尖三截）；两道分界线横着穿出笔身两侧
// （停在侧边中线上的线帽只擦到外缘，留一道细桥）；笔夹照旧是线，最后画，穿过去的分界线不会切断它
export const fill = ({ radius, stroke }) => [
  solid(body(radius)),
  knock([r30(`M${C - 3 - stroke} ${T + 16}H${C + 3 + stroke}`), r30(`M${C - 3 - stroke} ${T + 6}H${C + 3 + stroke}`)]),
  clipLine,
]
