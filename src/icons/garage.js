import { lane, rounded } from '../geometry'
import { doorway, groundLine, opening } from '../scene'
import { solid } from '../solid'
import { shell } from './home'

// 车库：和住宅同样的 45° 尖顶、屋檐和墙（home 的 shell，墙外缘 4.5–19.5），门换成带横缝的宽车库门（外缘 7.5–16.5、顶 13，离墙 1.5）
// 两道横缝把门洞（门框内缘到地平线上缘）三等分
const slats = (stroke) => {
  const [top, bottom] = [13 + stroke, 22 - stroke]
  const y = i => +(top + (bottom - top) * i / 3).toFixed(3)
  const [l, r] = [lane(7.5, 1, stroke), lane(16.5, -1, stroke)]
  return { d: `M${l} ${y(1)}H${r}M${l} ${y(2)}H${r}`, thin: true }
}

export default ({ radius, stroke }) => {
  const { roof, walls } = shell(radius, stroke)
  return [
    groundLine(stroke),
    roof,
    ...walls,
    rounded(opening(7.5, 16.5, 13, stroke), radius, false),
    slats(stroke),
  ]
}

// 实心：同 home，墙和屋顶围成的一块，屋檐照旧是线；车库门挖空（洞外扩半个线宽后是门框的中心线），
// 两道横缝照旧是细线、两头接在门框上；地平线最后画
export const fill = ({ radius, stroke }) => {
  const { roof, body } = shell(radius, stroke)
  return [
    solid(body),
    roof,
    doorway(7.5, 16.5, 13, radius, stroke),
    slats(stroke),
    groundLine(stroke),
  ]
}
