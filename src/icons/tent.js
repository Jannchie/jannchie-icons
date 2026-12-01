import { crisp, rounded } from '../geometry'
import { ground, groundLine } from '../scene'
import { cutout, solid } from '../solid'

// 帐篷：两片帐面在顶上交叉伸出（撑杆头），正中三角门帘；帐顶的尖不随全局圆角
// 帐顶 (12, 5.5)，帐面从顶点往两侧各展开 8（帐脚 4 / 20，在地平线两端里面 1.25：再往外，尖角模式下方头的线帽会从地平线头上冒出来）；撑杆头越过顶点再伸 1.5（墨迹离上边约 2）；门帘底宽 7.5、尖在 12.5
const apex = [12, 5.5]
const spread = 8
const parts = (radius, stroke) => {
  const g = ground(stroke)
  const slope = (g - apex[1]) / spread
  return {
    g,
    poles: [
      `M${apex[0] - spread} ${g}L${apex[0] + 1.5} ${apex[1] - 1.5 * slope}`,
      `M${apex[0] + spread} ${g}L${apex[0] - 1.5} ${apex[1] - 1.5 * slope}`,
    ],
    door: [[8.25, g], [12, 12.5, crisp(radius)], [15.75, g]],
  }
}

export default ({ radius, stroke }) => {
  const { poles, door } = parts(radius, stroke)
  return [
    groundLine(stroke),
    ...poles,
    rounded(door, radius, false),
  ]
}

// 实心：两片帐面围成的三角填实，撑杆头照旧是线；门帘按描边版门框的中心线挖空（两边顺着斜边往下穿出地面），帐底两个锐角在尖角模式下斜接出的尖从地平线下缘切平；地平线最后画、不被门切断
export const fill = ({ radius, stroke }) => {
  const { g, poles, door } = parts(radius, stroke)
  const dx = 3.75 * 2 / (g - 12.5) // 门帘的斜边再往下走 2 时横向多出的距离
  return [
    solid(`M${apex[0] - spread} ${g}L${apex[0]} ${apex[1]}L${apex[0] + spread} ${g}Z`),
    ...poles,
    cutout(rounded([[8.25 - dx, g + 2, 0], door[1], [15.75 + dx, g + 2, 0]], radius)),
    cutout(`M0 ${g + stroke / 2}H24V24H0Z`),
    groundLine(stroke),
  ]
}
