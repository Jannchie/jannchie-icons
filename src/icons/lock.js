import { rounded } from '../geometry'
import { knock, solid } from '../solid'

// 锁：锁身 + U 形锁梁 + 一道锁孔，16.5 × 20（常规字重）
// 横向固定中心线：锁身竖边 4.5 / 19.5、锁梁两腿 7.5 / 16.5（半径 4.5）、锁孔 12，都在 0.5 的倍数上，24px 下同一个相位；
// 常规字重下锁身墨迹宽 16.5 = 16px 的 11 像素（奇数），正中的锁孔正好占一列像素，两腿离锁身外缘 3 = 2 像素
// （锁身做成 3–21 的 18 宽是偶数个像素，锁孔会骑在两列像素中间发灰）
// 纵向固定外缘、线宽往里长：锁梁顶 2，锁身 10–22（高 12 = 16px 的 8 像素）
// lock-open 用同一个锁身和锁孔
export const body = (radius, stroke) => {
  const h = stroke / 2
  return rounded([[4.5, 10 + h], [19.5, 10 + h], [19.5, 22 - h], [4.5, 22 - h]], Math.min(radius, 2.5))
}
export const keyhole = 'M12 14.5V17.5'
const shackle = (stroke) => {
  const h = stroke / 2
  return `M7.5 ${10 + h}V${6.5 + h}A4.5 4.5 0 0 1 16.5 ${6.5 + h}V${10 + h}`
}

export default ({ radius, stroke }) => [body(radius, stroke), shackle(stroke), keyhole]

// 实心：锁身填实，锁孔挖空，锁梁照旧是线
export const fill = ({ radius, stroke }) => [solid(body(radius, stroke)), knock(keyhole), shackle(stroke)]
