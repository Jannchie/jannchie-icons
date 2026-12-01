import { crisp, rounded } from '../geometry'
import { doorway, ground, groundLine, lane, opening } from '../scene'
import { knock, solid } from '../solid'

// 咖啡馆：store 那样的 45° 梯形遮阳棚，但矮一格（外缘顶 2.5、底 7），墙外缘 3–21；
// 墙上正中挂一只咖啡杯（杯身 7.5–13.5 × 9.5–14.5，右边一只小把手，杯连把手居中），门在杯子下面（外缘 9–15、顶 16）。
// 遮阳棚说明是临街的小店，杯子说明卖的是咖啡：只有遮阳棚就是 store
const parts = (radius, stroke) => {
  const h = stroke / 2
  const [top, bottom] = [lane(2.5, 1, stroke), 7 - h]
  const half = 10 - h
  const rise = bottom - top
  const g = ground(stroke)
  return {
    g,
    bottom,
    half,
    awning: rounded([[12 - half, bottom, crisp(radius)], [12 - half + rise, top], [12 + half - rise, top], [12 + half, bottom, crisp(radius)]], radius),
    wallL: 3 + h,
    wallR: 21 - h,
  }
}
const cup = [
  'M7.5 9.5H13.5V12.5A2 2 0 0 1 11.5 14.5H9.5A2 2 0 0 1 7.5 12.5Z',
  'M13.5 10.5H14.75A1.5 1.5 0 0 1 14.75 13.5H13.232', // 下端接在杯底圆角上
]

export default ({ radius, stroke }) => {
  const { g, bottom, awning, wallL, wallR } = parts(radius, stroke)
  return [
    groundLine(stroke),
    awning,
    `M${wallL} ${bottom}V${g}`,
    `M${wallR} ${bottom}V${g}`,
    ...cup,
    rounded(opening(9, 15, 16, stroke), radius, false),
  ]
}

// 实心：遮阳棚、店面各一块，棚底边整条挖穿分开（同 store）；杯子挖出轮廓（杯身留实心），门挖空；地平线最后画
export const fill = ({ radius, stroke }) => {
  const { g, bottom, half, awning, wallL, wallR } = parts(radius, stroke)
  return [
    solid(awning),
    solid(`M${wallL} ${bottom}H${wallR}V${g}H${wallL}Z`),
    knock([`M${12 - half - stroke} ${bottom}H${12 + half + stroke}`, ...cup]),
    doorway(9, 15, 16, radius, stroke),
    groundLine(stroke),
  ]
}
