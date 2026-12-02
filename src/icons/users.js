import { GAP } from '../clearance'
import { circle } from '../geometry'
import { clear, solid } from '../solid'

// 多人：前面一人完整，后面一人只露出右半边的头和肩
// 左右已经贴 2，只往上下长：两人的肩膀底落到 22（原来 20.75 / 20.25），头放大（前 3.25 → 3.75，后 3 → 3.5）、往上挪，顶的墨迹约 3
// 前面一人：头圆心 (8.75, 7.75)，肩膀外缘 2–15.5、顶 14.5；后面一人：头圆心 (16.5, 7.25)，肩膀是圆心 (15.5, 底)、半径 5.75 × 6.75 的椭圆的右上一段
const parts = (stroke) => {
  const h = stroke / 2
  const b = 22 - h
  return {
    front: [circle(8.75, 7.75, 3.75), `M${2 + h} ${b}A${6.75 - h} ${7.5 - stroke} 0 0 1 ${15.5 - h} ${b}`],
    backHead: 'M14.857 4.16A3.5 3.5 0 1 1 16.622 10.748',
    backShoulder: `M17 ${+(b - 6.75 * Math.sqrt(1 - (1.5 / 5.75) ** 2)).toFixed(3)}A5.75 6.75 0 0 1 ${22 - h} ${b}`,
    b,
  }
}

export default ({ stroke }) => {
  const { front, backHead, backShoulder } = parts(stroke)
  return [...front, backHead, backShoulder]
}

// 实心：后面一人补成完整的头和肩膀填实，在前面一人四周让出缝，再把前面一人（头、封口的肩膀）填实压在上面
export const fill = ({ stroke }) => {
  const { front, b } = parts(stroke)
  const closed = [front[0], `${front[1]}Z`]
  return [
    solid([circle(16.5, 7.25, 3.5), `M9.75 ${b}A5.75 6.75 0 0 1 ${22 - stroke / 2} ${b}Z`]),
    clear(closed, GAP),
    solid(closed),
  ]
}
