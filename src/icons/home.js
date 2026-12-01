import { rounded } from '../geometry'
import { doorway, ground, groundLine, lane, opening } from '../scene'
import { solid } from '../solid'

// 住宅：45° 尖顶，屋脊在 2.5；屋檐线头的墨迹正好到 2 / 22（和地平线一样宽），墙从屋面上取交点
// 墙外缘 4.5–19.5（15 宽，16px 下 10 像素），屋檐比墙多伸出 2.5；门外缘 9–15、顶 13（6 × 9，离墙 4.5）
// shell：屋顶 + 墙，home-heart、garage 也用
const apex = [12, 2.5]
const roofY = x => apex[1] + Math.abs(x - apex[0])
export function shell(radius, stroke) {
  const h = stroke / 2
  const g = ground(stroke)
  const eave = 10 - h
  const [l, r] = [lane(4.5, 1, stroke), lane(19.5, -1, stroke)]
  return {
    roof: rounded([[12 - eave, roofY(12 - eave)], apex, [12 + eave, roofY(12 + eave)]], radius, false),
    walls: [`M${l} ${roofY(l)}V${g}`, `M${r} ${roofY(r)}V${g}`],
    // 实心版的墙和屋顶围成的一块（底下两个角贴着地平线，不收圆角）
    body: rounded([[l, roofY(l)], apex, [r, roofY(r)], [r, g, 0], [l, g, 0]], radius),
  }
}

export default ({ radius, stroke }) => {
  const { roof, walls } = shell(radius, stroke)
  return [
    groundLine(stroke),
    roof,
    ...walls,
    rounded(opening(9, 15, 13, stroke), radius, false),
  ]
}

// 实心：墙和屋顶围成的一块，屋檐照旧是线；门挖空（洞外扩半个线宽后正好是描边版门框的中心线），
// 地平线最后画，门洞不切断它
export const fill = ({ radius, stroke }) => {
  const { roof, body } = shell(radius, stroke)
  return [
    solid(body),
    roof,
    doorway(9, 15, 13, radius, stroke),
    groundLine(stroke),
  ]
}
