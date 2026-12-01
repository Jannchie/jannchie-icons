import { dot } from '../scene'

// WiFi：底部一个点 + 往上三道同心圆弧（左右各张开 45°）
// 弧距 4.5（16px 下正好 3 像素），半径 4.25 / 8.75 / 13.25：最外一道的线头离左右边约 1.9（粗字重 1.6，再大就不到 1.5 了）；
// 圆点直径 3。扇面是扁的，按外框垂直居中后上下离边约 4.25
const [cx, cy] = [12, 18.25]
const arc = (r) => {
  const d = +(r * Math.SQRT1_2).toFixed(3)
  return `M${cx - d} ${cy - d}A${r} ${r} 0 0 1 ${cx + d} ${cy - d}`
}

export default () => [arc(4.25), arc(8.75), arc(13.25), dot(cx, cy, 3)]
