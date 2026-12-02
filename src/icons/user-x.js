import { danger } from '../tone'
import { figure, figureSolid } from '../user'

// 删除用户：和添加用户同一个人形 + 右侧叉（16.5–20.5 × 7.5–11.5，同一条路径里交叉）
const cross = ['M16.5 7.5L20.5 11.5M20.5 7.5L16.5 11.5']

export default ({ stroke }) => [...figure(stroke), ...danger(cross)]

// 实心：头填实、肩膀封口填实；叉照旧是线
export const fill = ({ stroke }) => [figureSolid(stroke), ...danger(cross)]
