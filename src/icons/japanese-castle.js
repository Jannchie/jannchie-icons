import { crisp, lane, rounded } from '../geometry'
import { eaves } from '../roofs'
import { dot, ground, groundLine } from '../scene'
import { knock, solid } from '../solid'

// 天守阁：向上收分的石垣，上面两层飞檐，屋脊两端的鯱上翘；石垣的斜角不随全局圆角
// 各层的横线都按外缘落在 22 − 1.5n 上（常规字重下层高 3 / 4.5，16px 下是整像素）：石垣顶上缘 17.5，下层檐口下缘 14.5、屋脊上缘 10，
// 上层檐口下缘 8.5、屋脊上缘 4，鯱翘到墨迹贴 2；石垣外缘 3–21，底层墙外缘 6–18，上层墙外缘 7.5–16.5
const cx = 12
const parts = (radius, stroke) => {
  const h = stroke / 2
  const g = ground(stroke)
  const [stone, low, lowRidge, high, highRidge] = [lane(17.5, 1, stroke), lane(14.5, -1, stroke), 10 + h, lane(8.5, -1, stroke), 4 + h]
  const [w1, w2] = [6 - h, 12 - lane(7.5, 1, stroke)] // 底层、上层墙的半宽
  return {
    g,
    stone,
    low,
    lowRidge,
    high,
    w1,
    w2,
    base: closed => rounded([[3 + h, g], [lane(4.5, 1, stroke), stone, crisp(radius)], [lane(19.5, -1, stroke), stone, crisp(radius)], [21 - h, g]], radius, closed),
    lowRoof: eaves(cx, lowRidge, low, 4.5, 6.75, radius),
    highRoof: eaves(cx, highRidge, high, 1.5, 5, radius),
    shachi: [`M${cx - 1.5} ${highRidge}L${cx - 2.25} ${2 + h}`, `M${cx + 1.5} ${highRidge}L${cx + 2.25} ${2 + h}`],
  }
}
const windows = [dot(cx - 2.25, 16), dot(cx + 2.25, 16)]

export default ({ radius, stroke }) => {
  const { stone, low, lowRidge, high, w1, w2, base, lowRoof, highRoof, shachi } = parts(radius, stroke)
  return [
    groundLine(stroke),
    base(false),
    `M${cx - w1} ${stone}V${low}`,
    `M${cx + w1} ${stone}V${low}`,
    ...windows,
    lowRoof,
    `M${cx - w2} ${lowRidge}V${high}`,
    `M${cx + w2} ${lowRidge}V${high}`,
    highRoof,
    ...shachi,
  ]
}

// 实心：石垣、两层墙身和飞檐填实，窗挖空；顶层檐口挖一道缝，屋顶不和下面糊成一块
// （下层檐口、石垣顶边不挖：再挖两道缝窗户就和缝连在一起了）；鯱、地平线照旧是线
export const fill = ({ radius, stroke }) => {
  const { stone, low, lowRidge, high, w1, w2, base, lowRoof, highRoof, shachi } = parts(radius, stroke)
  return [
    solid([
      base(true),
      rounded([[cx - w1, low], [cx + w1, low], [cx + w1, stone], [cx - w1, stone]], 0),
      lowRoof,
      rounded([[cx - w2, high], [cx + w2, high], [cx + w2, lowRidge], [cx - w2, lowRidge]], 0),
      highRoof,
    ]),
    knock([...windows, `M${cx - 5} ${high}H${cx + 5}`]),
    ...shachi,
    groundLine(stroke),
  ]
}
