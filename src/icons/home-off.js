import { off, offFill } from '../off'
import base, { fill as baseFill } from './home'

// 划掉的住宅
export default off(base)

// 实心：住宅的实心版在斜线两侧让出缝，再画斜线。地平线贴着 22，斜线末端 (21, 21) 的缝把它的右端整段让掉，不留碎墨
export const fill = offFill(baseFill)
