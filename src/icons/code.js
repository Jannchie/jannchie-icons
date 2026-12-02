import { crisp, rounded } from '../geometry'

// 代码 </>
// 不用 symbols 的 code 放大（那个比例是给角标用的，放大到整幅上下空着近 5）：两个 45° 尖括号横竖各 5.5（6.5–17.5），尖在 2.75 / 21.25；
// 斜杠和竖直成 15°，从 4 到 20。墨迹约 20 × 17.5
const slash = 8 * Math.tan(Math.PI / 12)
export default ({ radius }) => [
  rounded([[8.25, 6.5], [2.75, 12], [8.25, 17.5]], crisp(radius), false),
  rounded([[15.75, 6.5], [21.25, 12], [15.75, 17.5]], crisp(radius), false),
  `M${+(12 + slash).toFixed(3)} 4L${+(12 - slash).toFixed(3)} 20`,
]
