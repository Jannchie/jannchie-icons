import { ground, groundLine } from '../scene'

// 鸟居：整体是「开」字形——最上面的笠木中段平直、两端上翘，两根柱子从笠木落到地面，
// 柱间高处一道贯，两端伸出柱外
// 笠木两端翘到 (2.75, 2.75) / (21.25, 2.75)：墨迹正好到上边、左右边的 2
const pillars = [6.5, 17.5]
const top = 4.5
const nuki = 9.5

export default ({ stroke }) => [
  groundLine(stroke),
  `M2.75 2.75Q4.25 ${top} 6.5 ${top}H17.5Q19.75 ${top} 21.25 2.75`,
  `M4 ${nuki}H20`,
  ...pillars.map(x => `M${x} ${top}V${ground(stroke)}`),
]
