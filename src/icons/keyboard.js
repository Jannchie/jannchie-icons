import { rounded } from '../geometry'
import { dot } from '../scene'
import { cutout, solid } from '../solid'

// 键盘：外框 + 两排按键点 + 空格键
// 空格键和两排按键间距都是 3；每排 5 个点等距 3、以 12 为中心左右对称
const KEYS = [6, 9, 12, 15, 18]

export default ({ radius }) => [
  rounded([[2.5, 6], [21.5, 6], [21.5, 18], [2.5, 18]], Math.min(radius, 2)),
  ...[9, 12].flatMap(y => KEYS.map(x => dot(x, y, 1.75))),
  'M8 15H16',
]

// 实心：键盘一块，挖两排各三个宽键孔（4.5 × 2.25，隔 1.5）和一个长的空格键孔（10.5 × 2.25），三排之间各留 1.5 的梁
// 白的键孔多、黑的梁细，更像一块键帽排成的键盘；挖小圆点的话 16px 下是一片噪点
const FILL_KEYS = [3.75, 9.75, 15.75]
const key = (x, y, w, hgt, radius) => rounded([[x, y], [x + w, y], [x + w, y + hgt], [x, y + hgt]], Math.min(radius, 0.5))
export const fill = ({ radius }) => [
  solid(rounded([[2.5, 6], [21.5, 6], [21.5, 18], [2.5, 18]], Math.min(radius, 2))),
  cutout([
    ...[7.125, 10.875].flatMap(y => FILL_KEYS.map(x => key(x, y, 4.5, 2.25, radius))),
    key(6.75, 14.625, 10.5, 2.25, radius),
  ]),
]
