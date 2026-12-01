import { circle, oval } from '../geometry'
import { eye } from '../scene'
import { hole, knock, solid } from '../solid'

// 猕猴桃：切开的半个。椭圆的果面（墨迹 1.5–22.5 × 3–21，圆形可以探到 1.5；16px 下 14 × 12 像素，线宽变粗往里长）
// + 正中一个圆的白芯（墨迹直径 6，16px 下 4 像素的圈、里面 2 像素白）+ 白芯和果皮正中间疏疏的一圈六颗籽（在 6 × 5.25 的椭圆上，上下各一颗、两侧各两颗）
// 旧版一圈十颗籽紧贴着白芯：16px 下籽和白芯的圈连成一个灰圆盘。减到六颗、往外挪开，籽到芯、籽到果皮各空一个多像素
const [cx, cy] = [12, 12]
const flesh = stroke => oval(cx, cy, 10.5 - stroke / 2, 9 - stroke / 2)
const core = stroke => circle(cx, cy, 3 - stroke / 2)
const seeds = [...Array(6).keys()].map((i) => {
  const a = (i * 60 - 90) * Math.PI / 180
  return eye(+(cx + 6 * Math.cos(a)).toFixed(2), +(cy + 5.25 * Math.sin(a)).toFixed(2), 1.5)
})

export default ({ stroke }) => [flesh(stroke), core(stroke), ...seeds]

// 实心：果面一块，白芯整个挖成一个白圆（和描边版的圈一样大），籽挖成小白点
export const fill = ({ stroke }) => [solid(flesh(stroke)), hole(core(stroke)), knock(seeds)]
