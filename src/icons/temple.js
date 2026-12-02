import { lane, rounded } from '../geometry'
import { eaves } from '../roofs'
import { doorway, ground, groundLine, opening } from '../scene'
import { solid } from '../solid'

// 寺院：一层宽大的飞檐屋顶，屋脊两端的鸱尾上翘；墙身和门居中
// 屋脊外缘 4（离底边 18）、檐口外缘 10（离底边 12），檐角翘到墨迹约 2 / 22；墙身外缘 4.5–19.5（15 宽），门外缘 9–15、顶 13（6 × 9）
// 鸱尾从屋脊两端翘到墨迹贴 2，长约 2.2：比粗字重的线宽长，端点吸附不会把它收成一个点（原来长 1.6，粗字重下鸱尾消失）
const parts = (radius, stroke) => {
  const h = stroke / 2
  const [top, bottom] = [4 + h, 10 - h]
  return {
    g: ground(stroke),
    bottom,
    roof: eaves(12, top, bottom, 3.5, 9 - h, radius),
    finials: [`M8.5 ${top}L7.5 ${2 + h}`, `M15.5 ${top}L16.5 ${2 + h}`],
    wallL: lane(4.5, 1, stroke),
    wallR: lane(19.5, -1, stroke),
  }
}

export default ({ radius, stroke }) => {
  const { g, bottom, roof, finials, wallL, wallR } = parts(radius, stroke)
  return [
    groundLine(stroke),
    roof,
    ...finials,
    `M${wallL} ${bottom}V${g}`,
    `M${wallR} ${bottom}V${g}`,
    rounded(opening(9, 15, 13, stroke), radius, false),
  ]
}

// 实心：屋顶和墙身连成一块，鸱尾照旧是线；门挖空（同 home：洞外扩半个线宽后正好是描边版门框的中心线），地平线最后画
export const fill = ({ radius, stroke }) => {
  const { g, bottom, roof, finials, wallL, wallR } = parts(radius, stroke)
  return [
    solid([roof, rounded([[wallL, bottom], [wallR, bottom], [wallR, g], [wallL, g]], 0)]),
    ...finials,
    doorway(9, 15, 13, radius, stroke),
    groundLine(stroke),
  ]
}
