import { solid } from '../solid'
import { rotate } from '../transform'

// 扳手：一整条外轮廓。圆形扳手头（顶部切出 U 形开口）+ 胶囊形手柄；先竖直画，再顺时针转 45°，扳手头朝右上
// 原造型放大：扳手头半径 4.5 → 4.75，手柄宽 3.5 → 4、加长；转完后扳手头的墨迹离上边、右边约 2，手柄头离左边、下边约 2
// （原来扳手头贴 2.9、手柄头离 4.45：整体偏右上）
const [cx, cy, r] = [12, 5.75, 4.75] // 扳手头
const hw = 2 // 手柄半宽
const jaw = 1.6 // 开口半宽
const join = cy + Math.sqrt(r * r - hw * hw) // 手柄与扳手头的交接高度
const lip = cy - Math.sqrt(r * r - jaw * jaw) // 开口两侧落在圆上的高度
const bottom = 22.25

const upright = `M${cx - hw} ${join}`
  + `A${r} ${r} 0 0 1 ${cx - jaw} ${lip}`
  + `L${cx - jaw} ${cy}L${cx + jaw} ${cy}L${cx + jaw} ${lip}`
  + `A${r} ${r} 0 0 1 ${cx + hw} ${join}`
  + `L${cx + hw} ${bottom}A${hw} ${hw} 0 0 1 ${cx - hw} ${bottom}Z`
export const outline = rotate(upright, 45)

export default () => [outline]

// 实心：整把扳手一块
export const fill = () => [solid(outline)]
