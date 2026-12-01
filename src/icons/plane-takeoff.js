import { plane } from '../plane'
import { groundLine } from '../scene'
import { solid } from '../solid'
import { affine, rotate } from '../transform'

// 起飞：客机缩到 0.7、机头抬起 25°（朝右上），离跑道线（地平线）留开——机尾的平尾不碰到跑道
// 客机的位置不跟线宽动（Y 是机身中心的高度）：跑道线的外缘固定在 22
const K = 0.7
const Y = 11.25
const jet = radius => plane(radius).map(d => rotate(affine(d, K, K, 12 - 12 * K + 0.5, Y - 12 * K), -25, [12.5, Y]))

export default ({ radius, stroke }) => [groundLine(stroke), ...jet(radius)]

// 实心：机身一块，跑道线照旧
export const fill = ({ radius, stroke }) => [groundLine(stroke), ...solid(jet(radius))]
