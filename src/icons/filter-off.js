import { off, offFill } from '../off'
import { cutout } from '../solid'
import base, { fill as baseFill, NECK } from './filter'

// 无筛选
export default off(base)

// 实心：漏斗的左斜边和斜线平行（都是 45°，相距不到 1），让出缝以后漏斗口左下只会剩一条细边：
// 斜线左下方、漏斗颈左边（墨迹外缘 NECK[0]）以外的部分整块去掉，漏斗颈单独一根，顶端顺着斜线切
export const fill = offFill(opts => [...baseFill(opts), cutout(`M-1 -1L${NECK[0]} ${NECK[0]}V25H-1Z`)])
