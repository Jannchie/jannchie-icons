import { GAP } from '../clearance'
import { rounded } from '../geometry'
import { doorway, dot, ground, groundLine, opening } from '../scene'
import { knock, solid } from '../solid'

// 警察局：平顶楼，楼顶一盏警灯向两侧放光；光线只用横线和斜线，正中不放竖线
// 楼身外缘 3–21、顶 10；警灯外缘 9–15、圆顶外缘 4.5；斜的光线翘到墨迹贴 2；两扇窗点 x 6.75 / 17.25；门外缘 9–15、顶 16
const parts = (stroke) => {
  const h = stroke / 2
  const g = ground(stroke)
  const top = 10 + h
  return {
    h,
    top,
    wall: [[3 + h, g], [3 + h, top], [21 - h, top], [21 - h, g]],
    lamp: `M${9 + h} ${top}V7.5A${3 - h} ${3 - h} 0 0 1 ${15 - h} 7.5V${top}`,
  }
}
const rays = ['M4.5 7.5H7', 'M17 7.5H19.5', 'M5.75 2.75L7.75 4.75', 'M18.25 2.75L16.25 4.75']
const windows = [dot(6.75, 15), dot(17.25, 15)]

export default ({ radius, stroke }) => {
  const { wall, lamp } = parts(stroke)
  return [
    groundLine(stroke),
    rounded(wall, radius, false),
    lamp,
    ...rays,
    ...windows,
    rounded(opening(9, 15, 16, stroke), radius, false),
  ]
}

// 实心：楼身一块，两扇窗挖成圆点（尖角模式下也是圆的），门挖空；警灯单独一块，底边往上收成圆顶上的一段弓形，和楼顶之间留 GAP 的缝；
// 光线和地平线照旧是线
export const fill = ({ radius, stroke }) => {
  const { h, top, wall } = parts(stroke)
  const R = 3 - h
  const y = Math.min(top - stroke - GAP, 7.5)
  const w = Math.sqrt(R ** 2 - (7.5 - y) ** 2)
  return [
    solid(`${rounded(wall, radius, false)}Z`),
    knock(windows.map(p => ({ ...p, round: true }))),
    doorway(9, 15, 16, radius, stroke),
    solid(`M${12 - w} ${y}A${R} ${R} 0 0 1 ${12 + w} ${y}Z`),
    ...rays,
    groundLine(stroke),
  ]
}
