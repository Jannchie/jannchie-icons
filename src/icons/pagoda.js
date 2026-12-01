import { rounded } from '../geometry'
import { eaves } from '../roofs'
import { ground, groundLine } from '../scene'
import { knock, solid } from '../solid'

// 塔（五重塔的简化）：三层飞檐，自下而上收窄，每层之间露一小段塔身，顶上相轮
// 三层檐口加宽（檐角分别翘到离中线 5.5 / 7 / 9，底层檐角的墨迹离左右边约 2.3），相轮顶的墨迹贴 2，底层塔身落到新的地平线上
const cx = 12
const roofs = radius => [
  eaves(cx, 5.5, 8.5, 1.25, 4.5, radius),
  eaves(cx, 10.5, 13.5, 2.5, 6, radius),
  eaves(cx, 15.5, 18.5, 3.5, 8, radius),
]

export default ({ radius, stroke }) => {
  const g = ground(stroke)
  const [top, mid, low] = roofs(radius)
  return [
    groundLine(stroke),
    `M${cx} ${2 + stroke / 2}V5.5`,
    top,
    `M${cx - 2.5} 8.5V10.5`,
    `M${cx + 2.5} 8.5V10.5`,
    mid,
    `M${cx - 3.5} 13.5V15.5`,
    `M${cx + 3.5} 13.5V15.5`,
    low,
    `M${cx - 4.5} 18.5V${g}`,
    `M${cx + 4.5} 18.5V${g}`,
  ]
}

// 实心：三层飞檐和层间的塔身填实，每层檐口挖一道缝，层次不糊成一块；相轮、地平线照旧是线
const box = (l, t, r, b) => rounded([[l, t], [r, t], [r, b], [l, b]], 0)
export const fill = ({ radius, stroke }) => {
  const g = ground(stroke)
  const [top, mid, low] = roofs(radius)
  return [
    solid([
      top,
      box(cx - 2.5, 8.5, cx + 2.5, 10.5),
      mid,
      box(cx - 3.5, 13.5, cx + 3.5, 15.5),
      low,
      box(cx - 4.5, 18.5, cx + 4.5, g),
    ]),
    knock([[8.5, 4.5], [13.5, 6], [18.5, 8]].map(([y, w]) => `M${cx - w} ${y}H${cx + w}`)),
    `M${cx} ${2 + stroke / 2}V5.5`,
    groundLine(stroke),
  ]
}
