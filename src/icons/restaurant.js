import { lane, rounded } from '../geometry'
import { doorway, ground, groundLine, opening } from '../scene'
import { knock, solid } from '../solid'

// 餐厅：檐口出挑的平顶楼（同 post-office：檐口外缘顶 2.5、左右墨迹 2–22，墙外缘 3–21），墙上挂一副刀叉，门在下面正中（外缘 9–15、顶 16）。
// 刀叉照 utensils 的造法缩小：左边三齿叉（齿在 7.5 / 9.5 / 11.5，叉柄 9.5），右边单刃餐刀（刀背 16.5），从 5.5 到 13。刀叉是记号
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
const sign = [
  'M7.5 5.5V8C7.5 9.25 8.25 10 9.5 10C10.75 10 11.5 9.25 11.5 8V5.5',
  'M9.5 5.5V13',
  'M16.5 13V5.5C15 6.75 14.5 8.5 14.5 11.5H16.5',
]

export default ({ radius, stroke }) => {
  const { eave, walls } = parts(stroke)
  return [
    groundLine(stroke),
    eave,
    ...walls,
    ...sign,
    rounded(opening(9, 15, 16, stroke), radius, false),
  ]
}

// 实心：楼身一块，刀叉挖空，门挖空；檐口和地平线照旧是线
export const fill = ({ radius, stroke }) => {
  const { eave, block } = parts(stroke)
  return [
    solid(block),
    knock(sign),
    doorway(9, 15, 16, radius, stroke),
    eave,
    groundLine(stroke),
  ]
}
