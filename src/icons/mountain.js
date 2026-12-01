import { ground } from '../scene'
import { solid } from '../solid'

// 山：两座山峰（左高右低）连成一条闭合轮廓，底边就是地平线（墨迹底边贴 22）；
// 山脚 3 / 21，左峰尖 (9, 3.5)，右峰尖 (16, 9.25)，两峰之间的鞍部 (12.5, 12)
const ridge = g => `M3 ${g}L9 3.5L12.5 12L16 9.25L21 ${g}Z`

export default ({ stroke }) => [ridge(ground(stroke))]

// 实心：整座山
export const fill = ({ stroke }) => [solid(ridge(ground(stroke)))]
