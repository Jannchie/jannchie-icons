import { rounded } from '../geometry'
import { doorway, ground, groundLine, opening } from '../scene'
import { knock, solid } from '../solid'

// 健身房：拱顶的体育馆（墙外缘 3–21，拱从 10.5 起、拱顶外缘贴 2，和 warehouse 同一个棚），墙上一只横放的哑铃，门在下面正中（外缘 9–15、顶 16）。
// 哑铃照 dumbbell 的造法缩成线：里侧两片大杠铃片（9.5 / 14.5，高 5.5）、外侧两片小的（6.5 / 17.5，高 3），一根横杆（y 10.5）穿过去接在外侧两片上。
// 哑铃是记号；拱顶和别的平顶、坡顶建筑区分开
const hall = (stroke) => {
  const h = stroke / 2
  const g = ground(stroke)
  return `M${3 + h} ${g}V10.5A${9 - h} ${8.5 - h} 0 0 1 ${21 - h} 10.5V${g}`
}
const dumbbell = ['M6.5 10.5H17.5', 'M9.5 7.75V13.25', 'M14.5 7.75V13.25', 'M6.5 9V12', 'M17.5 9V12']

export default ({ radius, stroke }) => [
  groundLine(stroke),
  hall(stroke),
  ...dumbbell,
  rounded(opening(9, 15, 16, stroke), radius, false),
]

// 实心：楼身一块，哑铃挖空，门挖空；地平线最后画
export const fill = ({ radius, stroke }) => [
  solid(`${hall(stroke)}Z`),
  knock(dumbbell),
  doorway(9, 15, 16, radius, stroke),
  groundLine(stroke),
]
