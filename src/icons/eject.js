import { lane, rounded } from '../geometry'
import { solid } from '../solid'

// 弹出：朝上的三角 + 下面一道横线；三角和播放类图标一样是 30° 斜边的等边三角（底宽 15，高 ≈ 13）
// 横线的下缘在 21，三角底边的下缘在 16.5（两者之间的墨迹隔 3），三角尖的墨迹约在 3.2：整体上下居中，和 skip 转 90° 是同一个尺寸
const [l, r] = [4.5, 19.5]
const rise = (r - l) / 2 * Math.tan(Math.PI / 3)
const parts = (radius, stroke) => {
  const base = lane(16.5, -1, stroke)
  return [
    rounded([[l, base], [12, base - rise], [r, base]], radius),
    // 横线两头的墨迹和三角一样宽
    `M${l + 0.75} ${21 - stroke / 2}H${r - 0.75}`,
  ]
}

export default ({ radius, stroke }) => parts(radius, stroke)

// 实心：三角填实，下面的横线照旧是线
export const fill = ({ radius, stroke }) => {
  const [tri, bar] = parts(radius, stroke)
  return [solid(tri), bar]
}
