// 各国内容分级：每个体系一种外框，框里是放大的线条字母；长的分级（PG-13、MA15+）拆成上下两行
// 外框只用来区分体系（同样写着 12 的，带横栏的方框是 PEGI、圆是韩国），不是照搬各机构的官方标志
import { segments } from './clip'
import { circle, crisp, rounded } from './geometry'
import { LABEL, line, snap, textWidth } from './letters'
import { tagShape } from './marks'
import { hole, knock, solid, spans } from './solid'
import { translate } from './transform'

// 外框：shape(radius) 画框，box 是留给文字的区域 [左, 上, 右, 下]
// 外框都撑到画布边缘附近，文字区离外框中心线至少 3（扣掉两边半个线宽后还空 1.5），字不会贴着框
const sq = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
const FRAMES = {
  square: { shape: r => rounded(sq(2.5, 2.5, 21.5, 21.5), Math.min(r, 2.5)), box: [5.5, 5.5, 18.5, 18.5] },
  // 文字区左右离框 3（和别的框一样），E/10+ 这行才有地方放下 1、0 和角标 +
  tall: { shape: r => rounded(sq(3.5, 2.5, 20.5, 21.5), Math.min(r, 2.5)), box: [6.5, 5, 17.5, 19] },
  // PEGI 式：方框底部隔出一条横栏，数字在上面
  divided: { shape: r => [rounded(sq(2.5, 2.5, 21.5, 21.5), Math.min(r, 2.5)), 'M2.5 17.5H21.5'], box: [5.5, 5.5, 18.5, 14] },
  wide: { shape: r => rounded(sq(2.5, 4.5, 21.5, 19.5), Math.min(r, 2.5)), box: [5, 8, 19, 16] },
  // 八边形：斜边切掉 5，文字区的四个角离斜边也有 2 以上
  octagon: {
    shape: r => rounded([[7.5, 2.5], [16.5, 2.5], [21.5, 7.5], [21.5, 16.5], [16.5, 21.5], [7.5, 21.5], [2.5, 16.5], [2.5, 7.5]], Math.min(r, 1)),
    box: [5.5, 5.5, 18.5, 18.5],
  },
  // 平顶六边形
  hexagon: { shape: r => rounded([[7, 3.5], [17, 3.5], [22, 12], [17, 20.5], [7, 20.5], [2, 12]], Math.min(r, 1.5)), box: [7, 6.5, 17, 17.5] },
  diamond: { shape: r => rounded([[12, 1.5], [22.5, 12], [12, 22.5], [1.5, 12]], Math.min(r, 1.5)), box: [9.5, 8.5, 14.5, 15.5] },
  // 圆：只放单行，文字区取半径 7 的圆里高 7 的那条横带；半径 9.75，常规字重下墨迹外缘在 1.5 / 22.5（圆可以比方框多探出去半格，但不小于 1.5）
  circle: { shape: () => circle(12, 12, 9.75), box: [6, 8.5, 18, 15.5] },
  // 盾牌：文字放在上半部较宽的地方
  shield: { shape: r => rounded([[3.5, 2.5], [20.5, 2.5], [20.5, 12.5], [12, 21.5], [3.5, 12.5]], Math.min(r, 2)), box: [6.5, 5.25, 17.5, 12.75] },
  // 屋形：尖顶朝上，文字在下面方正的部分
  house: { shape: r => rounded([[12, 2], [21.5, 9.5], [21.5, 21.5], [2.5, 21.5], [2.5, 9.5]], Math.min(r, 2)), box: [5.5, 11, 18.5, 18.5] },
  // 标签：和 tag 系列同一个外框（marks.js），文字在右边方正的部分
  tag: { shape: tagShape, box: [10.5, 7.5, 18.5, 16.5] },
}

// 体系：外框 + 分级列表（文字里的 / 表示换行）；name 用来生成图标名 rating-<体系>-<分级>
export const SYSTEMS = {
  mpa: { frame: 'square', zh: '美国电影 MPA', ratings: ['G', 'PG', 'PG/13', 'R', 'NC/17'] },
  esrb: { frame: 'tall', zh: '北美游戏 ESRB', ratings: ['E', 'E/10+', 'T', 'M', 'AO', 'RP'] },
  pegi: { frame: 'divided', zh: '欧洲游戏 PEGI', ratings: ['3', '7', '12', '16', '18'] },
  bbfc: { frame: 'wide', zh: '英国 BBFC', ratings: ['U', 'PG', '12A', '12', '15', '18', 'R18'] },
  acb: { frame: 'octagon', zh: '澳大利亚 ACB', ratings: ['G', 'PG', 'M', 'MA/15+', 'R/18+', 'X/18+'] },
  eirin: { frame: 'hexagon', zh: '日本电影 映伦', ratings: ['G', 'PG/12', 'R/15+', 'R/18+'] },
  cero: { frame: 'diamond', zh: '日本游戏 CERO', ratings: ['A', 'B', 'C', 'D', 'Z'] },
  kmrb: { frame: 'circle', zh: '韩国电影 KMRB', ratings: ['ALL', '12', '15', '18'] },
  usk: { frame: 'shield', zh: '德国游戏 USK', ratings: ['0', '6', '12', '16', '18'] },
  cadpa: { frame: 'house', zh: '中国游戏 适龄提示', ratings: ['8+', '12+', '16+'] },
  // 图片敏感度（图片打标模型常用的四档）：general 普通、sensitive 敏感、questionable 过激、explicit 超过激
  sensitivity: { frame: 'tag', zh: '图片敏感度', ratings: ['G', 'S', 'Q', 'E'] },
}
export const ratingName = (system, text) => `rating-${system}-${text.replace('/', '').replace('+', '').toLowerCase()}`

// 文字用细线（外框的 0.7 倍），和外框拉开层次；字间、行间留 2，粗字重下也不粘连
const GAP = 2
// 两行字之间多留一点：每行单独吸附网格，行底、行顶各可能被推出去小半格，行间只留 2 时 MA 和 15+ 会贴上
const ROW_GAP = 3
// 结尾的 + 不占一个字位，缩成右上角的角标：臂长 PLUS，和前面的字隔 PLUS_GAP（和字间距一样）
const PLUS = 3
const PLUS_GAP = 2
// 字高上限 7.2（和画质标识一样大）；字宽最多是字高的 0.95 倍，字形偏瘦长更像标牌字
const MAX_SY = 1.2
const ASPECT = 0.95

// 文字排版：rows 是若干行 { chars, plus }，在 box 里求出能放下的最大字号，整体居中
function layout(rows, [x0, y0, x1, y1]) {
  const extra = r => (r.plus ? PLUS_GAP + PLUS : 0)
  const sy = Math.min(MAX_SY, (y1 - y0 - ROW_GAP * (rows.length - 1)) / (6 * rows.length))
  // 每行宽度和 sx 成正比（字间距固定），所以按「去掉间距后剩下的宽度 / 单位字宽」求 sx；
  // 各行单独求（字高统一）：共用一个 sx 的话，短行（R/15+ 的 R）会被长行压成一条窄缝，吸附网格后笔画缠成一团
  const sxOf = r => Math.min(sy * ASPECT, (x1 - x0 - extra(r) - GAP * (r.chars.length - 1)) / (textWidth(r.chars, 1, 0, LABEL)))
  const h = 6 * sy
  const top = (y0 + y1) / 2 - (h * rows.length + ROW_GAP * (rows.length - 1)) / 2
  return rows.flatMap((r, i) => {
    const sx = sxOf(r)
    const width = textWidth(r.chars, sx, GAP, LABEL)
    const left = (x0 + x1) / 2 - (width + extra(r)) / 2
    const y = top + i * (h + ROW_GAP)
    const out = line(r.chars, [left + width / 2, y + h / 2], sx, GAP, sy, LABEL)
    // 每一行单独吸附网格：两行一起吸的话，第二行的竖笔会把第一行的字母挤宽（MA15+ 的 M 和 A 贴在一起）
    // 再按吸附后的实际墨迹左右居中：按字位宽度居中时，窄字形 1 的竖笔偏在字位右侧，18、12 整体看着偏右；
    // 平移量取整数，吸附好的竖笔仍在 .5 上（行末的 + 一起挪）
    let row = snap(out)
    const xs = row.flatMap(d => segments(d).flatMap(sub => sub.segs.flatMap(g => [g.at(0)[0], g.at(1)[0]])))
    const shiftX = Math.round((x0 + x1) / 2 - (Math.min(...xs) + Math.max(...xs) + (r.plus ? PLUS_GAP + PLUS : 0)) / 2)
    row = row.map(d => translate(d, shiftX, 0))
    // 角标 + 不参与吸附（吸附会把两条臂各自挪得不一样长），直接把中心放在 .5 上，四条臂一样长
    if (r.plus) {
      const half = v => Math.round(v - 0.5) + 0.5
      const [px, py] = [half(left + width + PLUS_GAP + PLUS / 2) + shiftX, half(y + PLUS / 2)]
      row.push(`M${px - PLUS / 2} ${py}H${px + PLUS / 2}M${px} ${py - PLUS / 2}V${py + PLUS / 2}`)
    }
    return row
  })
}

const rowsOf = text => text.split('/').map(r => ({ chars: r.replace('+', ''), plus: r.endsWith('+') }))
const textOf = (text, box) => layout(rowsOf(text), box).map(d => ({ d, thin: true }))

export function rating(system, text, radius) {
  const { shape, box } = FRAMES[SYSTEMS[system].frame]
  return [shape(radius), ...textOf(text, box)].flat()
}

// 实心：外框铺成一块，字从里面挖掉；标签的穿孔挖空
// PEGI：横栏和上面的方块是两块独立的实心块（见 solid.js 的 spans），中间留 GAP 的缝；外侧四角和描边版墨迹的圆角一致，
// 缝两边的角只用 crisp 小圆角——不用一道两头收住的白线去挖，那样两端会留下连着外框的窄桥
function dividedFill(radius, stroke) {
  const h = stroke / 2
  const [x0, x1] = [2.5 - h, 21.5 + h]
  const R = radius ? Math.min(radius, 2.5) + h : 0
  const k = crisp(radius)
  const [[a0, a1], [b0, b1]] = spans(2.5, 21.5, [17.5], stroke)
  const block = (y0, y1, top, bottom) => ({ d: rounded([[x0, y0, top], [x1, y0, top], [x1, y1, bottom], [x0, y1, bottom]], 0), fill: true, exact: true })
  return [block(a0, a1, R, k), block(b0, b1, k, R)]
}
export function ratingFill(system, text, radius, stroke) {
  const { frame } = SYSTEMS[system]
  const { shape, box } = FRAMES[frame]
  const [body, ...rest] = [shape(radius)].flat()
  const base = frame === 'divided' ? dividedFill(radius, stroke) : frame === 'tag' ? [solid(body), hole(rest)] : [solid(body)]
  return [...base, knock(textOf(text, box))]
}
