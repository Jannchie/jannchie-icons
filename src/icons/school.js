import { circle, lane, rounded } from '../geometry'
import { doorway, dot, ground, groundLine, opening } from '../scene'
import { knock, solid } from '../solid'

// 学校：两翼平顶，正中钟楼高出一截、45° 山墙，楼上一只钟，门在钟楼底下
// 两翼外缘 3–21（18 宽）、平顶外缘 13（高 9 = 16px 的 6 像素）；钟楼外缘 7.5–16.5（9 宽），山墙屋脊在 2.5；
// 钟的外缘直径 4.5（圆心 (12, 9.5)，线宽往里长：各字重下离钟楼两壁的空隙都留得住，原来粗字重下钟贴着两壁）；
// 两翼各一扇窗点（x 6 / 18，直径 1.5，正在翼的内腔中间）；门外缘 9.75–14.25、顶 16（离钟楼两壁各 0.75）
const parts = (stroke) => {
  const h = stroke / 2
  const g = ground(stroke)
  const [l, r, tl, tr, wing] = [3 + h, 21 - h, lane(7.5, 1, stroke), lane(16.5, -1, stroke), 13 + h]
  const shoulder = 2.5 + (12 - tl)
  return {
    body: [[l, g, 0], [l, wing], [tl, wing], [tl, shoulder], [12, 2.5], [tr, shoulder], [tr, wing], [r, wing], [r, g, 0]],
    clock: circle(12, 9.5, 2.25 - h),
  }
}
const windows = [dot(6, 17.5, 1.5), dot(18, 17.5, 1.5)]

export default ({ radius, stroke }) => {
  const { body, clock } = parts(stroke)
  return [
    groundLine(stroke),
    rounded(body, radius, false),
    clock,
    ...windows,
    rounded(opening(9.75, 14.25, 16, stroke), radius, false),
  ]
}

// 实心：楼身一块（底下两个角贴着地平线，不收圆角），钟挖出轮廓（钟面留实心），两扇窗点挖空，门挖空；地平线最后画
export const fill = ({ radius, stroke }) => {
  const { body, clock } = parts(stroke)
  return [
    solid(rounded(body, radius)),
    knock([clock, ...windows]),
    doorway(9.75, 14.25, 16, radius, stroke),
    groundLine(stroke),
  ]
}
