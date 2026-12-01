import { crisp, rounded } from '../geometry'
import { ground, groundLine, lane } from '../scene'
import { knock, solid } from '../solid'

// 灯塔：向上收分的塔身、两道色环；顶上灯室加尖顶（塔尖不随全局圆角），两侧各两道光束；塔身的斜角不随全局圆角
// 塔脚外缘 7.5–16.5，收到 9.5 处宽 5；灯室 10.5–13.5 × 6.5–9.5，尖顶 2.75；光束伸到 4.5 / 19.5
const parts = (radius, stroke) => {
  const g = ground(stroke)
  const foot = lane(7.5, 1, stroke)
  const left = y => +(foot + (g - y) * (9.5 - foot) / (g - 9.5)).toFixed(3) // 塔身左边线
  const right = y => 24 - left(y)
  return {
    left,
    right,
    tower: closed => rounded([[foot, g], [9.5, 9.5, crisp(radius)], [14.5, 9.5, crisp(radius)], [24 - foot, g]], radius, closed),
  }
}
const bands = [13.5, 17.5]
const lamp = [[10.5, 9.5], [10.5, 6.5], [13.5, 6.5], [13.5, 9.5]]
const cap = radius => rounded([[9.5, 6.5], [12, 2.75, crisp(radius)], [14.5, 6.5]], radius)
const beams = ['M8.5 7L4.5 5.75', 'M8.5 9L4.5 10.25', 'M15.5 7L19.5 5.75', 'M15.5 9L19.5 10.25']

export default ({ radius, stroke }) => {
  const { left, right, tower } = parts(radius, stroke)
  return [
    groundLine(stroke),
    tower(false),
    ...bands.map(y => `M${left(y)} ${y}H${right(y)}`),
    rounded(lamp, Math.min(radius, 1), false),
    cap(radius),
    ...beams,
  ]
}

// 实心：塔身、灯室、尖顶合成一块，两道色环挖空（塔身分成三段）；光束和地平线照旧是线
export const fill = ({ radius, stroke }) => {
  const { left, right, tower } = parts(radius, stroke)
  return [
    solid(tower(true)),
    knock(bands.map(y => `M${left(y) - stroke} ${y}H${right(y) + stroke}`)),
    solid(rounded(lamp, Math.min(radius, 1))),
    solid(cap(radius)),
    ...beams,
    groundLine(stroke),
  ]
}
