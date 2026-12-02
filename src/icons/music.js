import { solid } from '../solid'
import { music } from '../symbols'

// 音乐：八分音符。symbols 的 music 等比放大（k 2.2 → 2.45）：上下墨迹贴 2；音符本身是瘦高的，左右仍空约 4.4
const K = 2.45

export default ({ radius }) => music([12, 11.75], K, radius)

// 实心：符头填实，符干和符尾照旧是线
export const fill = ({ radius }) => {
  const [head, ...rest] = music([12, 11.75], K, radius)
  return [solid(head), ...rest]
}
