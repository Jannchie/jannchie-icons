import { crisp, rounded } from '../geometry'
import { doorway, ground, groundLine, opening } from '../scene'
import { solid, stacked } from '../solid'

// 体育场：正面看的椭圆形场馆——顶上一圈椭圆看台口，两侧外墙落地，墙上一道顺着椭圆前沿的弧线分出上下两层；
// 正中拱门，看台后沿立两面旗
// 外墙外缘 3–21；看台口椭圆圆心 (12, 10)、半高 2；分层弧线在 13（最低处 15）；门外缘 9–15、顶 17.5（离弧线 1.75，原来两者压在一起）；
// 旗杆顶的墨迹贴 2
const [cx, rimY, ry] = [12, 10, 2]
const parts = (stroke) => {
  const h = stroke / 2
  const rx = 9 - h
  const backY = x => +(rimY - ry * Math.sqrt(1 - ((x - cx) / rx) ** 2)).toFixed(2) // 看台后沿上 x 处的 y
  return {
    h,
    rx,
    g: ground(stroke),
    backY,
    rim: `M${cx - rx} ${rimY}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0`,
  }
}
const flags = [7.5, 15.5]

export default ({ radius, stroke }) => {
  const { h, rx, g, backY, rim } = parts(stroke)
  return [
    groundLine(stroke),
    rim,
    `M${cx - rx} ${rimY}V${g}`,
    `M${cx + rx} ${rimY}V${g}`,
    `M${cx - rx} 13A${rx} ${ry} 0 0 0 ${cx + rx} 13`,
    ...flags.map(x => `M${x} ${backY(x)}V${2 + h}L${x + 3} ${3.25 + h}L${x} ${4.5 + h}`),
    rounded(opening(9, 15, 17.5, stroke), radius, false),
  ]
}

// 实心：看台口的椭圆在前，完整的一块；墙身在后，沿椭圆让出 GAP 的缝（见 solid.js 的 stacked），门挖空。
// 墙上的分层弧线实心版不画：描边版那条半椭圆两端和外墙相切，挖出来的缝在墙边收成越来越细的尖条、还在外轮廓上啃出缺口；
// 椭圆和门之间又不高，椭圆让出缝以后再挖一道线，夹在中间的上层只剩细条。
// 旗子是实心小三角（贴着旗杆的两个角给 0.5 的小圆角，尖角模式下锐角斜接不会比旗杆顶还高），旗杆和地平线照旧是线
export const fill = ({ radius, stroke }) => {
  const { h, rx, g, backY, rim } = parts(stroke)
  return [
    ...stacked(`M${cx - rx} ${g}V${rimY}H${cx + rx}V${g}Z`, rim),
    doorway(9, 15, 17.5, radius, stroke),
    ...flags.flatMap(x => [
      `M${x} ${backY(x)}V${2 + h}`,
      solid(rounded([[x, 2 + h, 0.5], [x + 3, 3.25 + h], [x, 4.5 + h, 0.5]], crisp(radius))),
    ]),
    groundLine(stroke),
  ]
}
