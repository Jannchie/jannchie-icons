import { stacked } from '../solid'
import { rotate } from '../transform'

// 热狗：俯视，左下到右上。香肠是一根填实的长条（先横着画：0.75–23.25 × 9.75–14.25），
// 上下两瓣面包各是一道拱（面包 5–19 × 6–18），拱的两端落在香肠边上；香肠和面包之间空 3
// 香肠填实以后，横截面上只剩「线 — 白 — 黑 — 白 — 线」五段，不再是四道平行的细线加一道波浪；芥末酱去掉了（黑香肠上画不出来）
const tilt = d => rotate(d, -45, [12, 12])
const sausage = tilt('M3.75 10.5H20.25A1.5 1.5 0 0 1 20.25 13.5H3.75A1.5 1.5 0 0 1 3.75 10.5Z')
const TOP = 'M5 10.5C5 7.5 6.5 6 9 6H15C17.5 6 19 7.5 19 10.5'
const BOTTOM = 'C19 16.5 17.5 18 15 18H9C6.5 18 5 16.5 5 13.5'
const lips = [tilt(TOP), tilt(`M19 13.5${BOTTOM}`)]

export default () => [{ d: sausage, fill: true }, ...lips]

// 实心：面包一整块，香肠在前，面包在香肠四周让出缝
export const fill = () => stacked(tilt(`${TOP}V13.5${BOTTOM}Z`), sausage)
