import { knock, solid } from '../solid'
import { body, keyhole } from './lock'

// 解锁：和 lock 同一个锁身、同一道锁梁（两腿 7.5 / 16.5、半径 4.5、顶 2），
// 锁梁右边停在水平线往上 25° 处，右腿没有了：线头离锁身顶约 4
const shackle = (stroke) => {
  const h = stroke / 2
  const cy = 6.5 + h
  const a = 25 * Math.PI / 180
  return `M7.5 ${10 + h}V${cy}A4.5 4.5 0 0 1 ${+(12 + 4.5 * Math.cos(a)).toFixed(3)} ${+(cy - 4.5 * Math.sin(a)).toFixed(3)}`
}

export default ({ radius, stroke }) => [body(radius, stroke), shackle(stroke), keyhole]

// 实心：锁身一块，挖掉锁孔；锁梁照旧是线
export const fill = ({ radius, stroke }) => [solid(body(radius, stroke)), knock(keyhole), shackle(stroke)]
