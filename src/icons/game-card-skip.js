import { card, cardFill } from '../game-card'
import { knock } from '../solid'

// 功能牌·跳过：牌心的斜椭圆上直接画一道斜杠，椭圆 + 斜杠就是禁止符号，牌心里不再套一个小圆圈
// 斜杠从左上到右下（45°），两头正好落在椭圆的线上；和椭圆一样用主线宽
// 旧版在牌心里再画一个半径 3 的细线圆圈 + 斜杠：圆圈离椭圆只有两格，16px 下两圈线和斜杠缠成一个结
const slash = 'M8.375 8.375L15.625 15.625'

export default ({ radius }) => [...card(radius), slash]

// 实心：牌面填实，牌心椭圆挖成一圈缝，斜杠挖空（两头和椭圆的缝连通）
export const fill = ({ radius }) => [...cardFill(radius), knock(slash)]
