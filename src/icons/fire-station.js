import { crisp, rounded } from '../geometry'
import { doorway, dot, ground, groundLine, opening } from '../scene'
import { hole, solid } from '../solid'

// 消防站：平顶车库，两扇卷帘门各一道横缝；屋顶正中一座带四坡顶的瞭望钟楼，楼里挂一口小钟
// 车库外缘 3–21、顶 10；钟楼中心线 9.5 / 14.5（固定中心线：粗字重下楼里还挂得下钟）、顶的外缘 4，四坡顶的檐伸到 7.5 / 16.5、顶点 2.5；
// 两扇卷帘门外缘 6–11 和 13–18、顶 13（墙和门之间的墨迹隔 1.5，两扇门之间隔 2）；门窄，门框的圆角最多 1，免得读成两个拱
const parts = (radius, stroke) => {
  const h = stroke / 2
  const g = ground(stroke)
  const [l, r, top, tl, tr, tt] = [3 + h, 21 - h, 10 + h, 9.5, 14.5, 4 + h]
  return {
    g,
    l,
    r,
    top,
    tl,
    tr,
    tt,
    // 钟楼顶上两个角只收 crisp 小圆角：四坡顶要压在角上，大圆角会让坡顶和楼顶之间夹出一道细缝
    tower: [[tl, top], [tl, tt, crisp(radius)], [tr, tt, crisp(radius)], [tr, top]],
    roof: [[7.5, tt], [12, 2.5], [16.5, tt]],
    slats: { d: `M${6 + h} 17H${11 - h}M${13 + h} 17H${18 - h}`, thin: true },
  }
}
const bell = dot(12, 7.5, 1.5)
const doors = [[6, 11], [13, 18]]

export default ({ radius, stroke }) => {
  const { g, l, r, top, tl, tr, tower, roof, slats } = parts(radius, stroke)
  return [
    groundLine(stroke),
    rounded([[l, g], [l, top], [tl, top]], radius, false),
    rounded([[tr, top], [r, top], [r, g]], radius, false),
    rounded(tower, radius, false),
    rounded(roof, radius, false),
    `M${tl} ${top}H${tr}`,
    bell,
    ...doors.map(([a, b]) => rounded(opening(a, b, 13, stroke), Math.min(radius, 1), false)),
    slats,
  ]
}

// 实心：车库、钟楼、四坡顶连成一整块（坡顶两端的檐角只用 crisp 小圆角，大圆角会把坡顶磨成圆包；车库底下两个角贴着地平线，不收圆角）；钟楼挖空（四壁和楼板各留一个线宽，和描边版一样），
// 钟挂回洞里；两扇卷帘门挖空（洞外扩半个线宽后是门框的中心线），横缝照旧是细线、两头接在门框上；地平线最后画
export const fill = ({ radius, stroke }) => {
  const { g, l, r, top, tl, tr, tt, tower, roof, slats } = parts(radius, stroke)
  return [
    solid([
      rounded([[l, g, 0], [l, top], [r, top], [r, g, 0]], radius),
      rounded(tower, radius),
      rounded([[...roof[0], crisp(radius)], roof[1], [...roof[2], crisp(radius)]], radius),
    ]),
    hole(`M${tl + stroke} ${tt + stroke}H${tr - stroke}V${top - stroke}H${tl + stroke}Z`),
    bell,
    ...doors.map(([a, b]) => doorway(a, b, 13, Math.min(radius, 1), stroke)),
    slats,
    groundLine(stroke),
  ]
}
