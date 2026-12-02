import { GAP } from '../clearance'
import { circle, crisp, lane, rounded } from '../geometry'
import { ground, groundLine } from '../scene'
import { clear, hole, knock, solid } from '../solid'

// 教堂：正中尖塔顶十字，两侧斜顶侧殿靠在塔上；塔里一扇圆窗、一扇拱门
// 塔外缘 7.5–16.5（9 宽：圆窗、拱门离两壁各 0.75），塔肩 10、塔尖 5.5，十字顶的墨迹贴 2；侧殿外墙外缘 3 / 21，墙顶 15，斜顶靠到塔上 12 处
const parts = (radius, stroke) => {
  const h = stroke / 2
  const g = ground(stroke)
  const [l, r, al, ar] = [lane(7.5, 1, stroke), lane(16.5, -1, stroke), 3 + h, 21 - h]
  return {
    h,
    g,
    tower: closed => rounded([[l, g], [l, 10], [12, 5.5, crisp(radius)], [r, 10], [r, g]], radius, closed),
    aisles: [`M${al} ${g}V15L${l} 12`, `M${ar} ${g}V15L${r} 12`],
    aisleBlocks: [`M${al} ${g}V15L${l} 12V${g}Z`, `M${ar} ${g}V15L${r} 12V${g}Z`],
    cross: [`M12 ${2 + h}V5.5`, 'M10.75 3.5H13.25'],
  }
}
const rose = circle(12, 12.75, 1.5)

export default ({ radius, stroke }) => {
  const { g, tower, aisles, cross } = parts(radius, stroke)
  return [
    groundLine(stroke),
    tower(false),
    ...cross,
    ...aisles,
    rose,
    `M10.5 ${g}V18A1.5 1.5 0 0 1 13.5 18V${g}`,
  ]
}

// 实心：塔身一块，两侧的侧殿各一块、和塔身之间让出缝；圆窗挖空（窗芯留实心），拱门挖空；十字和地平线照旧是线
export const fill = ({ radius, stroke }) => {
  const { h, g, tower, aisleBlocks, cross } = parts(radius, stroke)
  return [
    solid(aisleBlocks),
    clear(tower(true), GAP),
    solid(tower(true)),
    knock(rose),
    hole(`M${10.5 + h} ${g}V18A${1.5 - h} ${1.5 - h} 0 0 1 ${13.5 - h} 18V${g}Z`),
    ...cross,
    groundLine(stroke),
  ]
}
