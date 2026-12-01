import { GAP } from '../clearance'
import { dot } from '../scene'

// 暖气片：并排的三片圆头竖片（分隔线隔 4.5，墨迹 6.75–21.75 × 3–17.25，线宽变粗往里长），两边的侧壁往下落成两只脚（到 21）；
// 左边一个阀门：一截横管 + 管头上的圆旋钮（直径 3，墨迹 2.25–5.25）
// 16px 下：旋钮 2 像素 + 横管 1 像素 + 暖气片 10 像素（四道 1 像素的线、三道 2 像素的缝）
const [X0, X1] = [6.75, 21.75]
const valve = [dot(3.75, 9.75, 3), 'M5 9.75H7.25']

export default ({ stroke }) => {
  const h = stroke / 2
  const xs = [X0 + h, 12, 16.5, X1 - h]
  const top = 3 + h
  const arcs = xs.slice(1).map((x, i) => {
    const r = (x - xs[i]) / 2
    return `A${r} ${r} 0 0 1 ${x} ${top + r}`
  })
  return [
    `M${xs[0]} ${21 - h}V${top + (xs[1] - xs[0]) / 2}${arcs.join('')}V${21 - h}`,
    `M${xs[0]} 17.25H${xs[3]}`,
    ...xs.slice(1, -1).map(x => `M${x} ${top + 2.25}V17.25`),
    ...valve,
  ]
}

// 实心：三片各一块完整的圆头竖条，片和片之间留 GAP 的缝；两只脚、阀门照旧是线
export const fill = ({ stroke }) => {
  const h = stroke / 2
  const w = (X1 - X0 - GAP * 2) / 3
  const r = w / 2
  const pieces = [0, 1, 2].map((i) => {
    const a = X0 + i * (w + GAP)
    return { d: `M${a} ${17.25 + h}V${3 + r}A${r} ${r} 0 0 1 ${a + w} ${3 + r}V${17.25 + h}Z`, fill: true, exact: true }
  })
  return [...pieces, `M${X0 + h} 17.25V${21 - h}`, `M${X1 - h} 17.25V${21 - h}`, ...valve]
}
