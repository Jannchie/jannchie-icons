import { rounded } from '../geometry'
import { ground, groundLine, lane } from '../scene'
import { knock, solid } from '../solid'

// 摩天楼：两级退台的高塔，顶上天线；下段三道竖向窗带
// 下段外缘 6–18（12 宽）、退台上缘 10；上段外缘 9–15、顶 5.5；天线顶的墨迹贴 2
const cx = 12
const parts = (radius, stroke) => {
  const h = stroke / 2
  const g = ground(stroke)
  const [l, r, il, ir, step, top] = [6 + h, 18 - h, 9 + h, 15 - h, 10 + h, lane(5.5, 1, stroke)]
  return {
    tower: closed => rounded([[l, g, 0], [l, step], [il, step], [il, top], [ir, top], [ir, step], [r, step], [r, g, 0]], radius, closed),
    antenna: `M${cx} ${2 + h}V${top}`,
  }
}
const windows = [-2.5, 0, 2.5].map(dx => ({ d: `M${cx + dx} 13.5V19`, thin: true }))

export default ({ radius, stroke }) => {
  const { tower, antenna } = parts(radius, stroke)
  return [
    groundLine(stroke),
    tower(false),
    antenna,
    ...windows,
  ]
}

// 实心：塔身填实（底下两个角贴着地平线，不收圆角），三道窗带挖空；天线、地平线照旧是线
export const fill = ({ radius, stroke }) => {
  const { tower, antenna } = parts(radius, stroke)
  return [
    solid(tower(true)),
    knock(windows),
    antenna,
    groundLine(stroke),
  ]
}
