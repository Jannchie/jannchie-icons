import { rounded } from '../geometry'
import { doorway, dot, ground, groundLine, lane, opening } from '../scene'
import { knock, solid } from '../solid'

// 公寓楼：宽矮的平顶楼，檐口出挑，三层窗点每层四扇，门居中（门那一层只留两侧的窗）
// 檐口外缘顶 2.5、左右墨迹 2–22（和地平线一样宽）；墙外缘 3–21（18 宽）；窗点四列（6.75 起、列距 3.5）三层（7 / 11 / 15）；门外缘 9–15、顶 16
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
const columns = [6.75, 10.25, 13.75, 17.25]
const windows = [...[7, 11].flatMap(y => columns.map(x => dot(x, y))), dot(6.75, 15), dot(17.25, 15)]

export default ({ radius, stroke }) => {
  const { eave, walls } = parts(stroke)
  return [
    groundLine(stroke),
    eave,
    ...walls,
    ...windows,
    rounded(opening(9, 15, 16, stroke), radius, false),
  ]
}

// 实心：两面墙和檐口围成的楼身一块（直角，和描边版一样），檐口照旧是线；窗点挖成圆点（尖角模式下也是圆的；粗字重下不再放大，免得点和点之间只剩细条），门挖空（洞外扩半个线宽后是门框的中心线）；
// 地平线最后画，门洞不切断它
export const fill = ({ radius, stroke }) => {
  const { eave, block } = parts(stroke)
  return [
    solid(block),
    eave,
    knock(windows.map(w => ({ ...w, round: true, eye: true }))),
    doorway(9, 15, 16, radius, stroke),
    groundLine(stroke),
  ]
}
