import { circle } from '../geometry'
import { hole, solid } from '../solid'

// 钥匙：圆形钥匙头 + 45° 钥匙杆 + 两个齿；四边墨迹离边都是 2.25（圆和斜线头）
// 钥匙头圆心 (7.25, 16.75)、半径 4.25；钥匙杆从圆上 45° 处伸到 (21, 3)；两个齿一长一短（2.25 / 1.75）
const head = [7.25, 16.75, 4.25]
const d = head[2] * Math.SQRT1_2
const lines = [
  `M${+(head[0] + d).toFixed(3)} ${+(head[1] - d).toFixed(3)}L21 3`,
  'M18.25 5.75L20.5 8',
  'M15.5 8.5L17.25 10.25',
]

export default () => [circle(...head), ...lines]

// 实心：钥匙头填实，正中挖一个小孔（穿钥匙圈的孔）；杆和齿照旧是线
export const fill = ({ stroke }) => [
  solid(circle(...head)),
  hole(circle(head[0], head[1], 1.75 - stroke / 2)),
  ...lines,
]
