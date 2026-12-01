import { rounded } from '../geometry'
import { dot } from '../scene'
import { knock, solid } from '../solid'
import { LEFT_FOLDS, MIDLINE } from './brain'

// 半机械脑：左半照旧是圆鼓鼓的脑叶 + 两道褶皱；右半的轮廓换成切角的直边（像一块机壳），里面只有一道短走线 + 一个实心焊点
// 「一半是肉、一半是机器」从轮廓上就看得出来，不靠半个脑子里的小细节；16px 下右半边里只有一个点
// 左半的四段圆弧和 brain 的一样；右半的直边：顶 y 5、底 y 19，竖边在 x 19.5，上下各切一个角
const LEFT_ARCS = 'M12 5A2.6 2.6 0 0 0 7.5 5.75A3 3 0 0 0 4.75 11A2.8 2.8 0 0 0 6 16.25A3.6 3.6 0 0 0 12 19'
const shell = radius => rounded([[12, 19], [16.5, 19], [19.5, 15.5], [19.5, 8.5], [16.5, 5], [12, 5]], Math.min(radius, 1), false)
const outline = radius => `${LEFT_ARCS}${shell(radius).replace(/^M[^LA]+/, '')}Z`
const trace = ['M12 12H15', dot(15.75, 12, 3)]

export default ({ radius }) => [outline(radius), MIDLINE, ...LEFT_FOLDS, ...trace]

// 实心：整个脑子一块，脑沟整条挖穿，左半的褶皱、右半的走线和焊点挖空
export const fill = ({ radius }) => [solid(outline(radius)), knock(['M12 0V24', ...LEFT_FOLDS, trace[0], { ...trace[1], round: true }])]
