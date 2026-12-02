import { GAP } from '../clearance'
import { circle } from '../geometry'
import { clear } from '../solid'
import { accent } from '../tone'
import { affine } from '../transform'
import { figure, figureSolid } from '../user'
import settings from './settings'

// 用户设置：和添加用户同一个人形（见 src/user.js）+ 右下角齿轮（settings 缩到 0.45、中心 (18, 16.5)）；
// 一个同大的隐藏圆作为遮挡刀，肩膀在齿轮附近断开（同 server-cog）
const K = 0.45
const [cx, cy] = [18, 16.5]
const R = 8.6 * K

export default opts => [
  ...figure(opts.stroke),
  { d: circle(cx, cy, R), cut: true, hidden: true, occlude: true },
  ...accent(settings(opts).map(d => ({ d: affine(d, K, K, cx - 12 * K, cy - 12 * K), cut: true, detail: true }))),
]

// 实心：头填实、肩膀封口填实；在描边版遮挡圆的位置挖出缝，再把齿轮画成线
export const fill = opts => [
  figureSolid(opts.stroke),
  clear(circle(cx, cy, R), GAP),
  ...accent(settings(opts).map(d => ({ d: affine(d, K, K, cx - 12 * K, cy - 12 * K), detail: true }))),
]
