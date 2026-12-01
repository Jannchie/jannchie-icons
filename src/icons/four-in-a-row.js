import { frame } from '../geometry'
import { dot } from '../scene'
import { knock, solid } from '../solid'

// 四子棋：横长的棋盘框（墨迹 3–21 × 5.25–18.75，线宽变粗往里长；16px 下 12 × 9 像素）+ 2 行 3 列的孔位，
// 落了子的是大圆点（直径 3，16px 下 2 像素），空孔是小圆点（直径 1.5）；孔位隔 4.5（3 像素），离框 1 像素
// 支脚去掉了：两截斜的短线在 16px 下只是框底下的两个灰点
const XS = [7.5, 12, 16.5]
const YS = [9.75, 14.25]
// 1 = 落了子
const DISCS = [[0, 0, 1], [1, 1, 1]]
const board = (radius, stroke) => frame(stroke, Math.min(radius, 2), [3, 5.25, 21, 18.75])
const holes = YS.flatMap((y, r) => XS.map((x, c) => dot(x, y, DISCS[r][c] ? 3 : 1.5)))

export default ({ radius, stroke }) => [board(radius, stroke), ...holes]

// 实心：棋盘一块，孔位挖成白点——大小和描边版一样（棋子大、空孔小），尖角模式下也是圆的
export const fill = ({ radius, stroke }) => [solid(board(radius, stroke)), knock(holes.map(d => ({ ...d, round: true })))]
