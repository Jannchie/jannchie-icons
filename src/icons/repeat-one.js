import { crisp, rounded } from '../geometry'
import { loop } from './repeat'

// 单曲循环：列表循环（同 repeat 的环）+ 中间一个 45° 起笔的「1」（高 6，y 9–15）
export default ({ radius, stroke }) => [
  ...loop(radius, stroke),
  rounded([[10.75, 10.75], [12.5, 9], [12.5, 15]], crisp(radius), false),
]
