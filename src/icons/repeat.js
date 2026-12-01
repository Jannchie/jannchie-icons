import { crisp, rounded } from '../geometry'
import { arrow } from '../media'

// 列表循环：上下两段折线首尾相追，墨迹正好占满 2–22 的活动区
// 外缘固定、线宽往里长：竖边外缘 x 2 / 22，两行外缘 y 5 / 19（细字重下中心线 2.5 / 21.5、5.5 / 18.5，都在 .5 上）；
// 箭头两翼 3（16px 下正好 2 像素，45° 斜线踩在像素格上），翼尖墨迹正好到上下边的 2
// repeat-one 用同一个环
export const loop = (radius, stroke) => {
  const h = stroke / 2
  const [x0, x1, y0, y1] = [2 + h, 22 - h, 5 + h, 19 - h]
  return [
    rounded([[x0, 12], [x0, y0], [x1, y0]], radius, false),
    rounded(arrow(x1, y0, 'right', 3), crisp(radius), false),
    rounded([[x1, 12], [x1, y1], [x0, y1]], radius, false),
    rounded(arrow(x0, y1, 'left', 3), crisp(radius), false),
  ]
}

export default ({ radius, stroke }) => loop(radius, stroke)
