import { success } from '../tone'
import { figure, figureSolid } from '../user'

// 添加用户：用户往左挪 + 右侧加号
// 人像见 src/user.js：头和 user 一样大（外缘直径 10.5、顶 2），肩膀外缘 2–16、底 22；
// 加号在头的右边偏下（中心 (18.5, 9.5)、臂长 2.25，墨迹 15.5–21.5），离头的墨迹 1.25
const plus = ['M18.5 7.25V11.75', 'M16.25 9.5H20.75']

export default ({ stroke }) => [...figure(stroke), ...success(plus)]

// 实心：头填实、肩膀封口填实；加号照旧是线
export const fill = ({ stroke }) => [figureSolid(stroke), ...success(plus)]
