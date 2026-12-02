import { symbolFill } from '../list'
import { ban } from '../symbols'

// 禁止：symbols 的 ban 放大到圆半径 9（k = 9 / 3.25），和 clock、globe、info 同一个圆，四边墨迹离边 2.25
const K = 9 / 3.25

export default ({ radius }) => ban([12, 12], K, radius)

// 实心：圆面填实，斜线挖穿，圆面分成两半（和列表里的禁止符号同一个画法，见 list.js 的 symbolFill）
export const fill = ({ radius, stroke }) => symbolFill('ban', ban([12, 12], K, radius), stroke)
