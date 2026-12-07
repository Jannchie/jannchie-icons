import { rounded } from '../geometry'
import { knock, solid } from '../solid'
import { rotate } from '../transform'

// 电吉他：Strat 式双切角实心琴体（左角长、右角短，两角之间是琴颈槽）+ 三道等长的短横线（两个拾音器 + 琴桥，y 13.5 / 16 / 18.5） + 单线琴颈 + 偏向一侧的斜琴头
// 竖着画再逆时针转 45°，琴头朝左上（和 guitar 同向、同大小：琴体 y 7.5–21、最宽 6.9–17.1）
// 左角尖 (8, 7.5)、右角尖 (15.9, 8.6)，琴颈槽在 y 10.5（x 10.75–13.25），腰在 y 12.6，琴底 (12, 21)
// 琴头：一条边斜出去的四边形（x 10.75–13.25，右上角抬到 y 0.75），和 guitar 的方琴头分开
const t = d => rotate(d, -45)
const body = t('M8 7.5C6.9 7.5 6.6 8.9 7.2 10.2C7.7 11.3 8.3 11.8 8.2 12.6C8.1 13.4 6.9 14.4 6.9 16.4C6.9 19 9.2 21 12 21C14.8 21 17.1 19 17.1 16.4C17.1 14.4 15.9 13.4 15.8 12.6C15.7 11.8 16.6 11.2 16.8 10.2C17 9.2 16.6 8.6 15.9 8.6C14.9 8.6 14.6 10.5 13.25 10.5H10.75C9.4 10.5 9.1 7.5 8 7.5Z')
const pickups = [t('M10.25 13.5H13.75'), t('M10.25 16H13.75')]
const bridge = t('M10.25 18.5H13.75')
const neck = t('M12 10.5V3.75')
const head = radius => t(rounded([[10.75, 2], [13.25, 0.75], [13.25, 3.75], [10.75, 3.75]], Math.min(radius, 0.75)))

export default ({ radius }) => [body, ...pickups, bridge, neck, head(radius)]

// 实心：琴体、琴头各一块；拾音器和琴桥挖空；琴颈照旧是线
export const fill = ({ radius }) => [solid(body), knock([...pickups, bridge]), neck, solid(head(radius))]
