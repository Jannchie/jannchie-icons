import { circle, frame, rounded } from '../geometry'
import { dot } from '../scene'
import { knock, solid } from '../solid'

// 吉他音箱（一体式 combo）：方箱体（墨迹 3–21 × 5.5–22，线宽往里长）+ 顶上的提手（方圆的拱，8.5–15.5，顶到 2）
// + 箱面上沿一排三个旋钮点（y 8.75）+ 下面一只大喇叭（圆心 (12, 15.75)、半径 3.25，带中心点）
// 不画面板分隔线：washing-machine 是「面板线 + 圆滚筒门」，这里靠提手 + 一排旋钮 + 带防尘帽的喇叭分开；
// 和 speaker（竖长箱体、上下两只单元）的区别是方箱体、旋钮排、提手
const body = (radius, stroke) => frame(stroke, Math.min(radius, 2), [3, 5.5, 21, 22])
const handle = (radius, stroke) => rounded([[8.5, 5.5 + stroke / 2], [8.5, 2 + stroke / 2], [15.5, 2 + stroke / 2], [15.5, 5.5 + stroke / 2]], Math.min(radius, 1.5), false)
const knobs = [dot(7.5, 8.75), dot(12, 8.75), dot(16.5, 8.75)]
const cone = circle(12, 15.75, 3.25)
const cap = dot(12, 15.75)

export default ({ radius, stroke }) => [body(radius, stroke), handle(radius, stroke), ...knobs, cone, cap]

// 实心：箱体一块；旋钮点、喇叭的圆圈和中心点挖空（喇叭留成实心）；提手照旧是线
export const fill = ({ radius, stroke }) => [solid(body(radius, stroke)), knock([...knobs, cone, cap]), handle(radius, stroke)]
