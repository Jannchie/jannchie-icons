import { crisp, lane, rounded } from '../geometry'
import { doorway, dot, ground, groundLine, opening } from '../scene'
import { knock, solid } from '../solid'

// 谷仓：折线形（复折式）屋顶，草料窗一个点，大门带 X 形斜撑；屋顶折角不随全局圆角，门框保持直角好让斜撑顶进角里
// 墙外缘 3–21（18 宽），墙顶 9.5；屋顶的折角在墙里 2.5、高 5.25，屋脊在 2.75；大门外缘 7.5–16.5、顶 13（9 见方）
const parts = (radius, stroke) => {
  const h = stroke / 2
  const g = ground(stroke)
  const [l, r] = [3 + h, 21 - h]
  const c = crisp(radius)
  return {
    g,
    body: [[l, g, 0], [l, 9.5, c], [l + 2.5, 5.25, c], [12, 2.75], [r - 2.5, 5.25, c], [r, 9.5, c], [r, g, 0]],
    // X 形斜撑：门框中心线的四个角对角相连
    brace: { d: `M${lane(7.5, 1, stroke)} ${13 + h}L${lane(16.5, -1, stroke)} ${g}M${lane(16.5, -1, stroke)} ${13 + h}L${lane(7.5, 1, stroke)} ${g}`, thin: true },
  }
}
const hayDoor = dot(12, 7)

export default ({ radius, stroke }) => {
  const { body, brace } = parts(radius, stroke)
  return [
    groundLine(stroke),
    rounded(body, radius, false),
    hayDoor,
    rounded(opening(7.5, 16.5, 13, stroke), 0, false),
    brace,
  ]
}

// 实心：谷仓一整块（底下两个角贴着地平线，不收圆角），草料窗挖成圆点（尖角模式下也是圆的）；
// 大门挖空（洞外扩半个线宽后是门框的中心线），X 形斜撑照旧是细线、顶进门洞的四个角；地平线最后画
export const fill = ({ radius, stroke }) => {
  const { body, brace } = parts(radius, stroke)
  return [
    solid(rounded(body, radius)),
    knock({ ...hayDoor, round: true }),
    doorway(7.5, 16.5, 13, 0, stroke),
    brace,
    groundLine(stroke),
  ]
}
