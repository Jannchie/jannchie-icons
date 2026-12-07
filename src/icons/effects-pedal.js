import { circle, frame, ray } from '../geometry'
import { dot } from '../scene'
import { knock, solid } from '../solid'

// 效果器单块（正面，单旋钮）：窄高的盒子（墨迹 6–18 × 2–22）+ 上半部一只大旋钮（圆圈半径 3，圆心 (12, 7.75)，一根从圆心指到圈上的指针，朝右上）
// + 中间一颗指示灯小点 (12, 13.25) + 下面一个小圆的脚踩开关（圆圈半径 1.5，(12, 17.5)）+ 两侧接口（短横线，y 12.5，墨迹到 3 / 21）
// 只有一只旋钮：没有「一双眼睛」，不会连成脸；旋钮带指针、上大下小，和 speaker（上小下大的两只同心圆单元）反过来
const body = (radius, stroke) => frame(stroke, Math.min(radius, 2), [6, 2, 18, 22])
const knob = circle(12, 7.75, 3)
const hand = ray([12, 7.75], -55, 0, 3)
const led = dot(12, 13.25, 1.5)
const sw = circle(12, 17.5, 1.5)
const jacks = stroke => [`M${3 + stroke / 2} 12.5H${6 + stroke / 2}`, `M${18 - stroke / 2} 12.5H${21 - stroke / 2}`]

export default ({ radius, stroke }) => [body(radius, stroke), knob, hand, led, sw, ...jacks(stroke)]

// 实心：盒子一块；旋钮挖一圈带指针，指示灯挖空，脚踩开关挖一圈；接口照旧是线
export const fill = ({ radius, stroke }) => [solid(body(radius, stroke)), knock([knob, hand, led, sw]), ...jacks(stroke)]
