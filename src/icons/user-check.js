import { success } from '../tone'
import { figure, figureSolid } from '../user'

// 已验证用户：和添加用户同一个人形 + 右侧对勾（16.25–20.75 × 7.75–11.25）
const check = ['M16.25 9.5L18 11.25L20.75 7.75']

export default ({ stroke }) => [...figure(stroke), ...success(check)]

// 实心：头填实、肩膀封口填实；对勾照旧是线
export const fill = ({ stroke }) => [figureSolid(stroke), ...success(check)]
