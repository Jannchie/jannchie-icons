import { lane, rounded } from '../geometry'
import { ground, groundLine } from '../scene'
import { solid } from '../solid'

// 银行：古典式门廊，三角山花、四根柱、一级台基
// 山花、台基外缘 3–21（18 宽）；山花尖在 2.75，底边外缘 8.5；台基上缘 17.5（离底边 4.5）；
// 四根柱子外缘 4.5 / 9 和 15 / 19.5（常规字重下柱距 4.5 = 16px 的 3 像素，每根正好占一列像素）
// 山花两端各有一小段竖直的檐口（高 0.75），不画成闭合三角形：三角形的底角只有约 31°，
// 大圆角、粗字重下两条边在锐角里挤成一团圆疙瘩；加了檐口后变成一个直角和一个约 120° 的钝角
// 山花（museum 也用）；base 是山花底边的中心线
export const base = stroke => lane(8.5, -1, stroke)
export const pediment = (radius, stroke) => {
  const h = stroke / 2
  const [l, r, y] = [3 + h, 21 - h, base(stroke)]
  return rounded([[l, y], [l, y - 0.75], [12, 2.75], [r, y - 0.75], [r, y]], radius)
}

const parts = (radius, stroke) => {
  const h = stroke / 2
  const g = ground(stroke)
  const step = lane(17.5, 1, stroke)
  return {
    columns: [lane(4.5, 1, stroke), 9 + h, 15 - h, lane(19.5, -1, stroke)].map(x => `M${x} ${base(stroke)}V${step}`),
    podium: [[3 + h, g, 0], [3 + h, step], [21 - h, step], [21 - h, g, 0]],
  }
}

export default ({ radius, stroke }) => {
  const { columns, podium } = parts(radius, stroke)
  return [
    groundLine(stroke),
    pediment(radius, stroke),
    ...columns,
    rounded(podium, radius, false),
  ]
}

// 实心：山花、台基各一块，柱子和地平线照旧是线
export const fill = ({ radius, stroke }) => {
  const { columns, podium } = parts(radius, stroke)
  return [
    solid(pediment(radius, stroke)),
    ...columns,
    solid(rounded(podium, radius)),
    groundLine(stroke),
  ]
}
