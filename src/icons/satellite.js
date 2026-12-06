import { rounded } from '../geometry'
import { knock, solid } from '../solid'
import { rotate } from '../transform'

// 卫星：先横着画——中间方舱（10–14 × 10–14）、左右两块太阳能板（1–7、17–23，宽 6、高 6.5），
// 板中间一道竖向分隔线；舱和板相距 3，中间一截连杆（垂直接在两边的竖边上）；舱顶一根短天线 + 实心半圆小碟（圆弧朝外、平边朝舱体，天线杆垂直接在平边上）。再整体逆时针转 45°
// 转过去以后板的外角指向画布的两个角：板外端收到 1 / 23、板高 6.5 时，角上的墨迹离画布边 1.6（外端 0.5、高 7 时只有 1.06）
// 零件之间都留 3 以上（粗字重下拥挤检测的界线是 2.75），不会被自动调细
const [P0, P1] = [8.75, 15.25]
const panel = (x0, r) => rounded([[x0, P0], [x0 + 6, P0], [x0 + 6, P1], [x0, P1]], Math.min(r, 1))
const parts = r => [
  rounded([[10, 10], [14, 10], [14, 14], [10, 14]], Math.min(r, 1)),
  panel(1, r),
  panel(17, r),
  `M4 ${P0}V${P1}`,
  `M20 ${P0}V${P1}`,
  'M7 12H10',
  'M14 12H17',
  'M12 10V6.5',
  { d: 'M10 6.5A2 2 0 0 1 14 6.5Z', fill: true },
]
export default ({ radius }) => parts(radius).map(p => (typeof p === 'string' ? rotate(p, -45) : { ...p, d: rotate(p.d, -45) }))

// 实心：方舱、两块太阳能板填实，板中间的分隔线整条挖穿，每块板分成两片；连杆、天线照旧是线，小碟本来就是实心
const fillParts = (r, s) => [
  solid(rounded([[10, 10], [14, 10], [14, 14], [10, 14]], Math.min(r, 1))),
  solid(panel(1, r)),
  solid(panel(17, r)),
  knock([`M4 ${P0 - s}V${P1 + s}`, `M20 ${P0 - s}V${P1 + s}`]),
  'M7 12H10',
  'M14 12H17',
  'M12 10V6.5',
  solid('M10 6.5A2 2 0 0 1 14 6.5Z'),
]
const turn = p => (Array.isArray(p) ? p.map(turn) : typeof p === 'string' ? rotate(p, -45) : { ...p, d: rotate(p.d, -45) })
export const fill = ({ radius, stroke }) => fillParts(radius, stroke).map(turn)
