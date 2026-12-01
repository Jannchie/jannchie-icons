import { num, rounded } from './geometry'
import { DOT } from './line-widths'
import { hole } from './solid'

// 建筑类图标共用的场景约定：都站在同一条地平线上
// 地平线固定外缘、线宽往里长（见 docs/design.md 的 Stroke weights grow inward）：墨迹底边贴 22、左右正好 2–22，
// 和 calendar、trash、lock 这些贴 2 的图标底边对齐（原来中心线固定在 20.5、x 2.5–21.5：常规字重下底边 21.25，
// 一排图标里建筑总是高出 0.75，左右又多出 0.25）。细字重下中心线是 21.5 和 2.5 / 21.5，仍在 .5 上
export const GROUND_EDGE = 22
// 地平线中心线的 y
export const ground = stroke => GROUND_EDGE - stroke / 2
export const groundLine = stroke => `M${2 + stroke / 2} ${ground(stroke)}H${22 - stroke / 2}`

// 站在地平线上的东西，横竖线都排在 1.5 一格的格子里：竖线的墨迹边在 3 + 1.5n、横线的在 22 − 1.5n 上
// （常规线宽 1.5 = 16px 的 1 像素：每条线正好占一格，和地平线同一个相位，16px 下各条边都清楚）。
// 宽建筑的墙外缘 3–21（18 宽），中等的 4.5–19.5（15 宽），平顶外缘 2.5（高 19.5 = 16px 的 13 像素）。
// lane：一条线的中心线。edge 是常规字重下这条线朝外那一侧的墨迹边，dir 是往里的方向（+1 朝右 / 朝下，−1 朝左 / 朝上）。
// 一格宽 1.5，两条边里总有一条落在整数上：就固定那一条，线宽往另一边长——细字重下中心线落在 .5 上（24px 下清楚），
// 常规字重下外缘都在 edge。edge 在整数上是外缘固定；在 .5 上是里缘固定（粗字重往外长半格，细字重往里收半格）；
// 其余的（格子之外的细节）固定中心线
export function lane(edge, dir, stroke) {
  if (Number.isInteger(edge))
    return edge + dir * stroke / 2
  if (Number.isInteger(edge + dir * 1.5))
    return edge + dir * (1.5 - stroke / 2)
  return edge + dir * 0.75
}

// 点（窗户、列表圆点、散点等）：零长度路径，用独立的线宽画成实心点，不跟随全局线宽
// 圆头时是圆点，尖角时是方点；size 是点的直径
export const dot = (x, y, size = DOT) => ({ d: `M${x} ${y}h0`, dot: size })
// 眼睛：尖角模式下也是圆点（round），粗字重下不再变大（eye：直径只跟到常规线宽 DOT_STROKE 为止，细字重照常缩小）
// ——方眼和粗体下的大眼都让角色、动物显得呆
export const eye = (x, y, size = DOT) => ({ d: `M${x} ${y}h0`, dot: size, round: true, eye: true })

// 立在地平线上的门/窗洞：三边，底边落在地平线。x0–x1、top 是常规字重下门框墨迹的外缘（中心线见 lane）
export const opening = (x0, x1, top, stroke) => {
  const [l, r, t, g] = [lane(x0, 1, stroke), lane(x1, -1, stroke), lane(top, 1, stroke), ground(stroke)]
  return [[l, g], [l, t], [r, t], [r, g]]
}

// 实心版的门洞：在实心的墙上挖洞，参数和 opening 一样。洞外扩半个线宽后正好是描边版门框的中心线
// （轮廓从中心线往里收半个线宽，圆角跟着收），底边照旧落在地平线上、挖穿墙脚
export const doorway = (x0, x1, top, radius, stroke) => {
  const h = stroke / 2
  const [l, r, t, g] = [lane(x0, 1, stroke) + h, lane(x1, -1, stroke) - h, lane(top, 1, stroke) + h, ground(stroke)]
  return hole(rounded([[l, g], [l, t], [r, t], [r, g]], Math.max(0, radius - h), false))
}

// 软耳朵：从耳根 a 经耳尖 t 到耳根 b 的一段三次曲线（接在路径里，返回 `C…` 段）
// 两个控制点各从耳根朝耳尖方向推出 1.3 倍：曲线中点几乎正好落在耳尖上，两边微鼓、耳尖圆润，不是折线的尖角
export const softEar = (a, t, b, k = 1.3) => {
  const c = p => [p[0] + (t[0] - p[0]) * k, p[1] + (t[1] - p[1]) * k].map(v => +v.toFixed(3)).join(' ')
  return `C${c(a)} ${c(b)} ${b.map(v => +v.toFixed(3)).join(' ')}`
}

// 猫头（cat、maneki-neko）：一个扁椭圆的脸（圆心 (cx, cy)、半径 rx × ry），两只 softEar 软耳朵从椭圆上长出来，耳朵之间是一段平缓的头顶弧
// 左耳从 −160° 长到 −100°（耳尖在 −132° 方向、椭圆的 1.85 倍处），右耳从 −80° 到 −20°；最后一大段椭圆从 −20° 绕回 −160°
export function catHead([cx, cy], rx, ry) {
  const Q = (d, k = 1) => [cx + rx * k * Math.cos(d * Math.PI / 180), cy + ry * k * Math.sin(d * Math.PI / 180)]
  const P = (d, k = 1) => Q(d, k).map(num).join(' ')
  return `M${P(-160)}${softEar(Q(-160), Q(-132, 1.85), Q(-100), 1.12)}A${rx} ${ry} 0 0 1 ${P(-80)}${softEar(Q(-80), Q(-48, 1.85), Q(-20), 1.12)}A${rx} ${ry} 0 1 1 ${P(-160)}Z`
}
