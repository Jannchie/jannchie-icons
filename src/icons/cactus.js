import { ground } from '../scene'
import { solid } from '../solid'

// 仙人掌（树形）：主干（9.5–14.5，圆顶）+ 左右两条向上弯起的手臂（各 3 宽、圆顶），一条闭合轮廓，站在地平线上
// 手臂和主干之间、手臂的上下两边之间都隔 3：粗字重下缝还看得见
// 左臂 3.5–6.5、顶到 10，下沿 17.5、上沿 14.5 接回主干；右臂 17.5–20.5、顶到 8，下沿 14.5、上沿 11.5 接回主干
// 主干落到地平线上（墨迹底边贴 22），顶上不动：墨迹上下离边 2.75 / 2
const plant = g => `M9.5 6A2.5 2.5 0 0 1 14.5 6V11.5H17.5V8A1.5 1.5 0 0 1 20.5 8V11.5A3 3 0 0 1 17.5 14.5H14.5V${g}H9.5V17.5H6.5A3 3 0 0 1 3.5 14.5V10A1.5 1.5 0 0 1 6.5 10V14.5H9.5Z`
const soil = g => `M5.5 ${g}H18.5`

export default ({ stroke }) => [plant(ground(stroke)), soil(ground(stroke))]

// 实心：植株一块，地平线照旧是线
export const fill = ({ stroke }) => [solid(plant(ground(stroke))), soil(ground(stroke))]
