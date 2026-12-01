import { groundLine } from '../scene'
import { hole, solid } from '../solid'
import { HEART } from './heart'
import { shell } from './home'

// 住宅 + 爱心：和 home 同样的屋顶与墙（home 的 shell），门换成一颗缩小的爱心
// HEART 全是绝对坐标、数字成对出现：按 (12, 12.25) 为中心缩放 k 后移到 (cx, cy)
const k = 0.42
const [cx, cy] = [12, 15.25]
const fmt = n => String(Math.round(n * 1000) / 1000)
const heart = (() => {
  let i = 0
  return HEART.replace(/-?\d+(?:\.\d+)?/g, n => fmt(i++ % 2 ? cy + (n - 12.25) * k : cx + (n - 12) * k))
})()

export default ({ radius, stroke }) => {
  const { roof, walls } = shell(radius, stroke)
  return [groundLine(stroke), roof, ...walls, heart]
}

// 实心：墙和屋顶围成的一块，屋檐照旧是线；爱心挖空（洞是描边版爱心墨迹的外形），地平线最后画
export const fill = ({ radius, stroke }) => {
  const { roof, body } = shell(radius, stroke)
  return [solid(body), roof, hole(heart), groundLine(stroke)]
}
