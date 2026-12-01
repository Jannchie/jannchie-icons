import { rounded } from '../geometry'
import { doorway, ground, groundLine, lane, opening } from '../scene'
import { knock, solid } from '../solid'

// 邮局：平顶楼，檐口出挑，墙上挂一只信封，门在下面
// 檐口外缘顶 2.5、左右墨迹 2–22；墙外缘 3–21（18 宽）；信封 9 × 6（7.5–16.5 × 6.5–12.5）；门外缘 9–15、顶 16
const parts = (stroke) => {
  const h = stroke / 2
  const g = ground(stroke)
  const [l, r, top] = [3 + h, 21 - h, lane(2.5, 1, stroke)]
  return {
    eave: `M${2 + h} ${top}H${22 - h}`,
    walls: [`M${l} ${top}V${g}`, `M${r} ${top}V${g}`],
    block: `M${l} ${top}H${r}V${g}H${l}Z`,
  }
}
const envelope = radius => [
  rounded([[7.5, 6.5], [16.5, 6.5], [16.5, 12.5], [7.5, 12.5]], Math.min(radius, 1)),
  rounded([[7.5, 6.5], [12, 9.75], [16.5, 6.5]], radius, false),
]

export default ({ radius, stroke }) => {
  const { eave, walls } = parts(stroke)
  return [
    groundLine(stroke),
    eave,
    ...walls,
    ...envelope(radius),
    rounded(opening(9, 15, 16, stroke), radius, false),
  ]
}

// 实心：楼身一块，信封挖出轮廓和封口（信封留成实心），门挖空；檐口和地平线照旧是线
export const fill = ({ radius, stroke }) => {
  const { eave, block } = parts(stroke)
  return [
    solid(block),
    knock(envelope(radius)),
    doorway(9, 15, 16, radius, stroke),
    eave,
    groundLine(stroke),
  ]
}
