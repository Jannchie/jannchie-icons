import { crisp, rounded } from '../geometry'
import { dot, ground, groundLine, lane } from '../scene'
import { hole, stacked } from '../solid'

// 清真寺：正中洋葱顶，顶尖一颗圆点压在尖上当顶饰（离开尖的话中间只剩一道窄缝）；两侧尖顶宣礼塔，正中拱门；宣礼塔塔尖不随全局圆角
// 礼拜殿外缘 7.5–16.5，洋葱顶从 11.5 收到 4.75，顶饰的墨迹离上边 2.5；宣礼塔外缘 3–6.5 / 17.5–21（两壁的中心线相距 2：常规字重下中间留 0.5 的缝，离殿墙 1），塔肩 7.5、塔尖 4.5
const parts = (radius, stroke) => {
  const h = stroke / 2
  const g = ground(stroke)
  const [l, r] = [lane(7.5, 1, stroke), lane(16.5, -1, stroke)]
  const minaret = (a, b) => rounded([[a, g], [a, 7.5], [(a + b) / 2, 4.5, crisp(radius)], [b, 7.5], [b, g]], radius, false)
  return {
    h,
    g,
    l,
    r,
    dome: `M${l} 11.5C${l} 8 11.5 7.25 12 4.75C12.5 7.25 ${r} 8 ${r} 11.5`,
    minarets: [minaret(3 + h, 5 + h), minaret(19 - h, 21 - h)],
  }
}
const finial = dot(12, 3.5)

export default ({ radius, stroke }) => {
  const { g, l, r, dome, minarets } = parts(radius, stroke)
  return [
    groundLine(stroke),
    dome,
    `M${l} 11.5H${r}`,
    `M${l} 11.5V${g}`,
    `M${r} 11.5V${g}`,
    finial,
    ...minarets,
    `M10.5 ${g}V17A1.5 1.5 0 0 1 13.5 17V${g}`,
  ]
}

// 实心：礼拜殿、洋葱顶、两座宣礼塔各一块：洋葱顶画在礼拜殿前面，殿身在它下面让出 GAP 的缝；
// 宣礼塔离殿墙很近，殿身两侧也给塔让出 GAP；拱门挖空；顶饰圆点和地平线照旧
export const fill = ({ radius, stroke }) => {
  const { h, g, l, r, dome, minarets } = parts(radius, stroke)
  const R = 1.5 - h
  return [
    ...stacked(`M${l} ${g}V11.5H${r}V${g}Z`, `${dome}Z`, minarets.map(d => `${d}Z`)),
    hole(`M${10.5 + h} ${g}V17A${R} ${R} 0 0 1 ${13.5 - h} 17V${g}Z`),
    finial,
    groundLine(stroke),
  ]
}
