import { circle, rounded } from '../geometry'
import { doorway, ground, groundLine, lane, opening } from '../scene'
import { hole, solid } from '../solid'

// 车站：拱形大棚，拱里一只钟；拱脚一道挑檐，两墙落地，正中大门
// 挑檐的墨迹 2–22（和地平线一样宽，拱脚落在它两端里面 1.25）、上缘在 10；拱是半径 7.5 的半圆（拱脚 4.5 / 19.5），拱顶外缘 2.5；墙外缘 4.5–19.5；大门外缘 9–15、顶 13（6 × 9）
// 钟的外缘直径 4.5（圆心在挑檐中心线上方 3.75，线宽往里长：常规字重下离拱顶和挑檐各 0.75）
const parts = (stroke) => {
  const h = stroke / 2
  const g = ground(stroke)
  const y = 10 + h
  const [l, r] = [lane(4.5, 1, stroke), lane(19.5, -1, stroke)]
  return {
    arch: `M4.5 ${y}A7.5 7.5 0 0 1 19.5 ${y}`,
    cornice: `M${2 + h} ${y}H${22 - h}`,
    walls: [`M${l} ${y}V${g}`, `M${r} ${y}V${g}`],
    hall: `M${l} ${y}H${r}V${g}H${l}Z`,
    clock: circle(12, y - 3.75, 2.25 - h),
    hands: { d: `M12 ${y - 4.75}V${y - 3.75}H13`, detail: true },
  }
}

export default ({ radius, stroke }) => {
  const { arch, cornice, walls, clock, hands } = parts(stroke)
  return [
    groundLine(stroke),
    arch,
    cornice,
    ...walls,
    clock,
    hands,
    rounded(opening(9, 15, 13, stroke), radius, false),
  ]
}

// 实心：拱顶、墙身各一块；钟面整个挖成圆洞（外缘到描边版钟圈的外缘），指针画回洞里——只挖钟圈和指针的话，
// 钟面只剩几块碎渣，看着像月牙；大门挖空；挑檐和地平线照旧是线
export const fill = ({ radius, stroke }) => {
  const { arch, cornice, hall, clock, hands } = parts(stroke)
  return [
    solid(`${arch}Z`),
    solid(hall),
    hole(clock),
    hands,
    cornice,
    doorway(9, 15, 13, radius, stroke),
    groundLine(stroke),
  ]
}
