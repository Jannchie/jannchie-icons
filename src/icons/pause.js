import { lane, rounded } from '../geometry'
import { solid } from '../solid'

// 暂停：两根竖条，各 6 宽、18 高（外缘 4.5–10.5 和 13.5–19.5 × 3–21，原来各 5.5 × 15.5），中间隔 3
// 竖条的四条竖边都排在 1.5 一格的格子里（见 scene.js 的 lane）：16px 下每根条是「线、2 像素空、线」
const bar = (x0, x1, stroke) => {
  const [l, r, t, b] = [lane(x0, 1, stroke), lane(x1, -1, stroke), 3 + stroke / 2, 21 - stroke / 2]
  return [[l, t], [r, t], [r, b], [l, b]]
}
const bars = (radius, stroke) => [rounded(bar(4.5, 10.5, stroke), radius), rounded(bar(13.5, 19.5, stroke), radius)]

export default ({ radius, stroke }) => bars(radius, stroke)

export const fill = ({ radius, stroke }) => bars(radius, stroke).map(d => solid(d))
