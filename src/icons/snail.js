import { circle } from '../geometry'
import { ground } from '../scene'
import { knock, solid } from '../solid'

// 慢（蜗牛）：螺壳圆 + 3/4 圈螺旋，壳下是身体，左侧伸出头和两根触角；身体底边落在地平线上（墨迹底边贴 22）
// 螺壳半径 7（原来 6.5：地平线下移后上面空得更多，壳放大一圈），圆心 x 14.25（右缘的墨迹到 22，左缘离脖子还有 2.75），底部离身体底边 1；身体右端的墨迹到 22
const r = 7
const parts = (stroke) => {
  const g = ground(stroke)
  const y = g - 1 - r // 螺壳圆心
  const neck = y + 0.25 // 脖子顶端
  return {
    shell: circle(14.25, y, r),
    spiral: `M17.75 ${y}A3.5 3.5 0 1 0 14.25 ${y + 3.5}`,
    body: [
      `M${22 - stroke / 2} ${g}H7.5A3 3 0 0 1 4.5 ${g - 3}V${neck}`,
      `M4.5 ${neck}L3.25 ${neck - 3.25}`,
      `M4.5 ${neck}L5.5 ${neck - 3.5}`,
    ],
  }
}

export default ({ stroke }) => {
  const { shell, spiral, body } = parts(stroke)
  return [shell, spiral, ...body]
}

// 实心：螺壳一块，螺旋挖空；身子、触角照旧是线
export const fill = ({ stroke }) => {
  const { shell, spiral, body } = parts(stroke)
  return [solid(shell), knock(spiral), ...body]
}
