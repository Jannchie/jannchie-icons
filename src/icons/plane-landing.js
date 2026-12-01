import { plane } from '../plane'
import { groundLine } from '../scene'
import { solid } from '../solid'
import { affine, rotate } from '../transform'

// 降落：客机缩到 0.75、机头压低 25°（朝右下），在跑道线（地平线）上方
// 客机的位置不跟线宽动（Y 是机身中心的高度）：跑道线的外缘固定在 22，各字重下飞机和跑道的间距几乎不变
const K = 0.75
const Y = 12.25
const jet = radius => plane(radius).map(d => rotate(affine(d, K, K, 12 - 12 * K - 0.5, Y - 12 * K), 25, [11.5, Y]))

export default ({ radius, stroke }) => [groundLine(stroke), ...jet(radius)]

// 实心：机身一块，跑道线照旧
export const fill = ({ radius, stroke }) => [groundLine(stroke), ...solid(jet(radius))]
