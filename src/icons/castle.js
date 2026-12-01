import { crisp, rounded } from '../geometry'
import { ground, groundLine, lane } from '../scene'
import { hole, knock, solid } from '../solid'

// 城堡：两座带垛口的塔夹一段矮城墙，塔上一道箭窗，城墙正中拱门；垛口的角不随全局圆角
// 塔的外缘 3 / 21，塔宽 6：垛 2、口 2、垛 2；垛顶外缘 2.5，垛口底的上缘 4（口深 1.5 = 16px 的 1 像素），城墙顶外缘 7
const parts = (radius, stroke) => {
  const h = stroke / 2
  const g = ground(stroke)
  const [merlon, crenel, wallTop] = [lane(2.5, 1, stroke), 4 + h, 7 + h]
  const x = 3 + h // 左塔的左边
  const tower = l => [[l, merlon], [l + 2, merlon], [l + 2, crenel], [l + 4, crenel], [l + 4, merlon], [l + 6, merlon]]
  const r = crisp(radius)
  const sharp = pts => pts.map(([px, py]) => [px, py, r])
  return {
    g,
    wall: closed => rounded([
      [x, g, 0],
      ...sharp(tower(x)),
      [x + 6, wallTop, r],
      [18 - x, wallTop, r],
      ...sharp(tower(18 - x)),
      [24 - x, g, 0],
    ], radius, closed),
    slits: [`M${x + 3} 9.5V12`, `M${21 - x} 9.5V12`],
  }
}

export default ({ radius, stroke }) => {
  const { g, wall, slits } = parts(radius, stroke)
  return [
    groundLine(stroke),
    wall(false),
    ...slits,
    `M10.5 ${g}V16.5A1.5 1.5 0 0 1 13.5 16.5V${g}`,
  ]
}

// 实心：塔和城墙连成的一整块（底下两个角贴着地平线，不收圆角），两道箭窗挖空；
// 拱门挖空（洞外扩半个线宽后是门框的中心线）；地平线最后画
export const fill = ({ radius, stroke }) => {
  const h = stroke / 2
  const { g, wall, slits } = parts(radius, stroke)
  return [
    solid(wall(true)),
    knock(slits),
    hole(`M${10.5 + h} ${g}V16.5A${1.5 - h} ${1.5 - h} 0 0 1 ${13.5 - h} 16.5V${g}Z`),
    groundLine(stroke),
  ]
}
