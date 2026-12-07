import { rounded } from '../geometry'
import { knock, solid } from '../solid'
import { rotate, translate } from '../transform'

// 贝斯：P-Bass 式的窄长琴体（比电吉他小一圈：y 10.5–21.25、最宽 7.75–16.25，两只角一长一短）+ 一道拾音器 + 琴桥
// + 很长的单线琴颈（y 6–13）+ 加长的琴头（y 0.25–6），琴头一侧排 4 个弦钮（细线，间距 1.5）——「小琴体 + 长颈 + 单侧四钮」和电吉他分开
// 竖着画再逆时针转 45°，琴头朝左上；弦钮伸到左边，整体再往右下挪 (0.75, 0.5) 把墨迹摆回正中（四边留白 2.4–2.9）
const t = d => translate(rotate(d, -45), 0.75, 0.5)
const body = t('M8.75 10.5C7.9 10.5 7.6 11.6 8.1 12.7C8.5 13.6 8.9 14 8.8 14.6C8.7 15.3 7.75 16 7.75 17.5C7.75 19.6 9.6 21.25 12 21.25C14.4 21.25 16.25 19.6 16.25 17.5C16.25 16 15.3 15.3 15.2 14.6C15.1 14 15.7 13.6 15.9 12.8C16.1 12 15.8 11.5 15.25 11.5C14.4 11.5 14.2 13 13.1 13H10.9C9.8 13 9.6 10.5 8.75 10.5Z')
const pickup = t('M10.5 15.75H13.5')
const bridge = t('M10.5 18.5H13.5')
const neck = t('M12 13V6')
const head = radius => t(rounded([[10.75, 0.25], [13.25, 0.25], [13.25, 6], [10.75, 6]], Math.min(radius, 0.75)))
const pegs = [0.9, 2.4, 3.9, 5.4].map(y => ({ d: t(`M10.75 ${y}H9.25`), detail: true }))

export default ({ radius }) => [body, pickup, bridge, neck, head(radius), ...pegs]

// 实心：琴体、琴头各一块；拾音器和琴桥挖空；琴颈和弦钮照旧是线
export const fill = ({ radius }) => [solid(body), knock([pickup, bridge]), neck, solid(head(radius)), ...pegs]
