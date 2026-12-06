import { knock, solid } from '../solid'
// 袜子：袜筒 + 袜口线 + 往右前方拐过去的袜脚（脚跟、脚尖都是圆弧）
// 袜口上沿的墨迹外缘固定在 2，线宽往里长；袜口线跟着上沿走（墨迹上缘在 6，袜口一圈净高不变）；脚尖圆弧最低处的墨迹离画布底 1.65
const body = h => `M7.5 ${2 + h}H14.5V12L19 16A3.25 3.25 0 0 1 14.5 20.7L8.6 15.7A3 3 0 0 1 7.5 13.4Z`
export default ({ stroke }) => [
  body(stroke / 2),
  `M7.5 ${6 + stroke / 2}H14.5`,
]

// 实心：袜子一块，袜口线两头伸出两侧、整条挖穿（停在侧边中线上的话线帽只擦着外缘，留两道细桥）
export const fill = ({ stroke }) => [
  solid(body(stroke / 2)),
  knock(`M5 ${6 + stroke / 2}H17`),
]
