import { rounded } from '../geometry'
import { solid } from '../solid'
import { rotate } from '../transform'

// 战锤：长柄 + 横放的长方锤头；竖着画（锤头中轴 x = 12、顶 y = T，柄到 T + 20）再逆时针转 45°，
// 竖画时故意偏下，转完后墨迹在对角线上居中
// 原造型放大：锤头 11 × 5.5 → 12 × 6，柄 12.5 → 14
const T = 4.5
const head = radius => rotate(rounded([[6, T], [18, T], [18, T + 6], [6, T + 6]], Math.min(radius, 1.5)), -45)
const shaft = rotate(`M12 ${T + 6}V${T + 20}`, -45)

export default ({ radius }) => [shaft, head(radius)]

// 实心：锤头填实，长柄照旧是线
export const fill = ({ radius }) => [shaft, solid(head(radius))]
