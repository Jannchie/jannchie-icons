import { rounded } from '../geometry'
import { ground, groundLine, lane } from '../scene'
import { knock, solid } from '../solid'
import { base, pediment } from './bank'

// 博物馆：和 bank 同一个三角山花（外缘 3–21，两端各一小段竖直的檐口），山花下是一整面平墙（外缘 4.5–19.5），墙上挂一幅画：
// 画框外缘 7.5–16.5 × 10–19（9 见方，离墙、山花、地平线的墨迹都是 1.5），框里一座山（峰顶在框的左下，两坡 45°，左脚接在画框左边、右脚落在画框底边上）。
// 墙上的画是记号：bank 是一排柱子，这里换成画，看得出是收藏、展览的地方
const painting = (radius, stroke) => {
  const [l, r, t, b] = [lane(7.5, 1, stroke), lane(16.5, -1, stroke), lane(10, 1, stroke), lane(19, -1, stroke)]
  return [
    rounded([[l, t], [r, t], [r, b], [l, b]], Math.min(radius, 0.5)),
    rounded([[l, b - 1.5], [l + 2.5, b - 4], [l + 6.5, b]], Math.min(radius, 0.5), false),
  ]
}

export default ({ radius, stroke }) => {
  const h = stroke / 2
  const [g, y] = [ground(stroke), base(stroke)]
  return [
    groundLine(stroke),
    pediment(radius, stroke),
    `M${lane(4.5, 1, stroke)} ${y}V${g}`,
    `M${lane(19.5, -1, stroke)} ${y}V${g}`,
    ...painting(radius, stroke),
  ]
}

// 实心：山花一块，墙一块（底下两个角贴着地平线，不收圆角），山花底边整条挖穿、和墙分开（同 store 的遮阳棚）；
// 画框和山脊线从墙上挖出来（画面留实心）；地平线最后画
export const fill = ({ radius, stroke }) => {
  const h = stroke / 2
  const [g, y] = [ground(stroke), base(stroke)]
  return [
    solid(pediment(radius, stroke)),
    solid(`M${lane(4.5, 1, stroke)} ${y}H${lane(19.5, -1, stroke)}V${g}H${lane(4.5, 1, stroke)}Z`),
    knock([`M${3 - h} ${y}H${21 + h}`, ...painting(radius, stroke)]),
    groundLine(stroke),
  ]
}
