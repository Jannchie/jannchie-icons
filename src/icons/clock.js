import { circle } from '../geometry'
import { knock, solid } from '../solid'

// 时钟：圆 + 朝上的分针、45° 指向左下的时针（不指右下，是为了不和「划掉」的斜线重合）
// 圆 r = 9，和 globe、info、circle 同一个圆：常规字重下墨迹直径 19.5（16px 的 13 像素），离边 2.25
// 指针不照 symbols 的 clock 放大（那个造型是给角标用的，时针斜着比分针还长）：分针长 5.5（顶端 6.5），
// 时针每轴 2.75（长约 3.9，分针的 0.7），一长一短分得清
const face = circle(12, 12, 9)
const hands = 'M12 6.5V12L9.25 14.75'

export default () => [face, hands]

// 实心：表盘填实，指针挖空
export const fill = () => [solid(face), knock(hands)]
