import { dot } from '../scene'
import { brainFill, MIDLINE, outline } from './brain'

// 机械脑：大脑轮廓 + 中间脑沟 + 从脑沟上一高一低岔出去的两道短横线（右上、左下各一道），末端是实心焊点
// 脑沟当成电路的主干，两道岔线一左一右错开：整个脑子里只有两个点、两截线，16px 下每半边脑子里只有一个部件
const TRACES = [
  'M12 9.5H15', dot(15.75, 9.5, 3),
  'M12 14.5H9', dot(8.25, 14.5, 3),
]

export default () => [outline(), MIDLINE, ...TRACES]

// 实心：脑叶一块，挖掉脑沟和走线（焊点挖成圆孔）
export const fill = () => brainFill(TRACES.map(p => (typeof p === 'string' ? p : { ...p, round: true })))
