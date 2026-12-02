import { danger } from '../tone'
import { figure, figureSolid } from '../user'

// 移除用户：和添加用户同一个人形 + 右侧减号（和 user-plus 的加号同一个位置）
const minus = ['M16.25 9.5H20.75']

export default ({ stroke }) => [...figure(stroke), ...danger(minus)]

// 实心：头填实、肩膀封口填实；减号照旧是线
export const fill = ({ stroke }) => [figureSolid(stroke), ...danger(minus)]
