import { crisp, rounded } from '../geometry'
import { ground, lane } from '../scene'
import { knock, solid } from '../solid'

// 路锥：底座是一块扁平的闭合底板（外缘 3–21 × 18.5–22，常规字重下中间留 0.5 的缝），锥体是一整个梯形（顶 10.5–13.5、外缘 2.5，底 6.5–17.5），
// 中间一道反光带：梯形里两条横线（8.5、12.5），两端顶到斜边
const parts = (radius, stroke) => {
  const h = stroke / 2
  const g = ground(stroke)
  const [top, plate] = [lane(2.5, 1, stroke), lane(18.5, 1, stroke)] // 锥顶、底板上边的中心线
  const side = y => +(10.5 - (y - top) * 4 / (plate - top)).toFixed(3) // 左斜边在高度 y 处的 x
  return {
    plate,
    side,
    base: rounded([[3 + h, plate], [21 - h, plate], [21 - h, g], [3 + h, g]], Math.min(radius, 1)),
    cone: rounded([[10.5, top], [13.5, top], [17.5, plate], [6.5, plate]], crisp(radius)),
  }
}
const bands = [8.5, 12.5]

export default ({ radius, stroke }) => {
  const { side, base, cone } = parts(radius, stroke)
  return [base, cone, ...bands.map(y => `M${side(y)} ${y}H${24 - side(y)}`)]
}

// 实心：底板、锥体各一块，中间挖开一道缝；反光带的两条横线挖空（锥体分成三段）
export const fill = ({ radius, stroke }) => {
  const { plate, side, base, cone } = parts(radius, stroke)
  return [
    solid(base),
    solid(cone),
    // 两端各多伸一个线宽，把锥体切干净，不留连着的细丝
    knock([plate, ...bands].map(y => `M${side(y) - stroke} ${y}H${24 - side(y) + stroke}`)),
  ]
}
