import { dot } from '../scene'

// 和弦图（四根弦）：没有外框，顶上一根粗上弦枕，细竖弦 + 细品丝，四品、底下不封口；只画 4 根弦
// （x 5.25 / 9.75 / 14.25 / 18.75，间距 4.5，落在 16px 的像素格上），三个大圆点（直径 3.75）摆成一个倒三角——2 品、3 品、2 品，尤克里里的 G 和弦
// 弦少了一半，16px 下每根弦、每个点都分得开；代价是不再是「六弦」（尤克里里 / 贝斯的和弦图本来就是四根弦）
// 都是线和点：实心版和描边版一样，不导出 fill
const X = [5.25, 9.75, 14.25, 18.75]
const FRET = [9, 13, 17]
const ROW = [7, 11, 15, 19]
const nut = { d: 'M5.25 3.25H18.75V4.25H5.25Z', fill: true }
const strings = X.map(x => ({ d: `M${x} 4.25V21.25`, thin: true }))
const frets = FRET.map(y => ({ d: `M5.25 ${y}H18.75`, thin: true }))
const dots = [[1, 1], [2, 2], [3, 1]].map(([s, r]) => ({ ...dot(X[s], ROW[r], 3.75), round: true }))

export default () => [nut, ...strings, ...frets, ...dots]
