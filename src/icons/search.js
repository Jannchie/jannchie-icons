import { circle } from '../geometry'
import { solid } from '../solid'

// 搜索：镜片在左上 + 45° 手柄伸向右下
// 对角线统一按左上 → 右下（与划掉、禁止的斜线同向，也是主流图标库的惯例）
// 镜片圆心 (10.5, 10.5)、半径 7.5（常规字重下墨迹直径 16.5 = 16px 的 11 像素）；手柄从镜片上 45° 处伸到 (21, 21)；四边墨迹离边 2.25
// search-plus / -minus / -x / -check 把符号放在镜片圆心 (10.5, 10.5)，圆心不要挪
const d = 7.5 * Math.SQRT1_2
const handle = `M${+(10.5 + d).toFixed(3)} ${+(10.5 + d).toFixed(3)}L21 21`

export default () => [circle(10.5, 10.5, 7.5), handle]

// 实心：镜片是一块圆片
export const fill = () => [solid(circle(10.5, 10.5, 7.5)), handle]
