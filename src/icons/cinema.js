import { crisp, lane, rounded, through } from '../geometry'
import { doorway, ground, groundLine, opening } from '../scene'
import { knock, solid } from '../solid'
import { rotate } from '../transform'

// 电影院：楼身是一块场记板的板身（平顶楼，外缘 3–21、顶 8.5），门在正中（外缘 9–15、顶 13）；
// 楼顶是掀开的拍杆：一根 3 高的长条（和楼身一样宽）绕左下角的铰点（楼顶左角）逆时针抬起 12°，杆上三道斜条纹；抬起的一端墨迹离上边约 2。
// 掀开的场记板拍杆是记号：别的楼都是平顶或坡顶，场记板一眼就是电影
const parts = (radius, stroke) => {
  const h = stroke / 2
  const g = ground(stroke)
  const [l, r, top] = [3 + h, 21 - h, lane(8.5, 1, stroke)]
  const lift = d => rotate(d, -12, [l, top])
  return {
    lift,
    body: [[l, g, 0], [l, top], [r, top], [r, g, 0]],
    clapper: lift(rounded([[l, top - 3], [r, top - 3], [r, top], [l, top, crisp(radius)]], crisp(radius))),
    // 条纹：杆上从下沿斜到上沿的三道（离铰点 3 / 7 / 11），往右斜 2；第二道的下端还压在楼顶线上，再往右挪就和楼顶之间夹出一道细缝
    stripes: [3, 7, 11].map(d => [[l + d, top], [l + d + 2, top - 3]]),
  }
}

export default ({ radius, stroke }) => {
  const { lift, body, clapper, stripes } = parts(radius, stroke)
  return [
    groundLine(stroke),
    rounded(body, radius, false),
    clapper,
    ...stripes.map(([a, b]) => lift(through(a, b, 0))),
    rounded(opening(9, 15, 13, stroke), radius, false),
  ]
}

// 实心：楼身一块（门挖空），拍杆一块、三道条纹挖穿，分成四段；地平线最后画
export const fill = ({ radius, stroke }) => {
  const { lift, body, clapper, stripes } = parts(radius, stroke)
  return [
    solid(rounded(body, radius)),
    doorway(9, 15, 13, radius, stroke),
    solid(clapper),
    knock(stripes.map(([a, b]) => lift(through(a, b, stroke * 2)))),
    groundLine(stroke),
  ]
}
