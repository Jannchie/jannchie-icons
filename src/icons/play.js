import { rounded } from '../geometry'
import { triangle } from '../media'
import { solid } from '../solid'

// 播放：等边三角，竖直底边高 17.25（原来 14），重心大致对着画布中心
// 媒体控制这一族的尺寸：play 高约 17.5、pause 高 18；stop、skip、eject 高 15（方块和带竖线的看起来更大）；fast-forward / rewind 两个三角叠着，高约 13.5
// 竖直底边的外缘固定在 6（线宽往里长）：重心约在 11.7；常规圆角下右边的尖被圆角削掉一截，墨迹右缘约 21.3；
// 圆角 0 时尖是完整的，墨迹到 22.4——三角再大（高 18）圆角 0 下就出界了
const H = 17.25
const shape = (radius, stroke) => rounded(triangle(6 + stroke / 2, H), radius)

export default ({ radius, stroke }) => [shape(radius, stroke)]

export const fill = ({ radius, stroke }) => [solid(shape(radius, stroke))]
