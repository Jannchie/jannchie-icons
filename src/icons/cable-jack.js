import { rounded } from '../geometry'
import { solid } from '../solid'
import { rotate, translate } from '../transform'

// 6.35mm 乐器线插头：斜 45°、尖朝右上的直插头。竖着画（中轴 x = 12）再顺时针转 45°、往左下挪 (−0.8, 0.2) 把墨迹摆正：
// 插针是实心的细金属杆（墨迹宽 2.5）——圆头的 tip（墨迹 y −0.75–2.25）、一道绝缘环的缝（1 宽）、sleeve（墨迹 y 3.25 起，插进手柄）；
// 手柄是粗一圈的圆角筒（墨迹 8.5–15.5 × 10–18）；尾巴上一截线缆拐个弯垂下去
// 「细杆 + 分节的尖 + 粗手柄」，和 plug（两根插脚的电源插头）完全不同
const t = d => translate(rotate(d, 45), -0.8, 0.2)
const tip = t('M11.5 1.5V0.5A0.5 0.5 0 0 1 12.5 0.5V1.5Z')
const sleeve = t('M11.5 4H12.5V10.75H11.5Z')
const barrel = radius => t(rounded([[9.25, 10.75], [14.75, 10.75], [14.75, 17.25], [9.25, 17.25]], Math.min(radius, 1.5)))
const cable = t('M12 17.25V20C12 21.5 12.9 22.4 14.4 22.4')

export default ({ radius }) => [{ d: tip, fill: true }, { d: sleeve, fill: true }, barrel(radius), cable]

// 实心：tip、sleeve 本来就是实心；手柄填实；线缆照旧是线
export const fill = ({ radius }) => [solid([tip, sleeve, barrel(radius)]), cable]
