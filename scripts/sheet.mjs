// 对比表：把图标渲染成 PNG，用眼睛检查——数值审计（margins、audit:*）看不出认不认得出、轻重是否一致
// 每行一个图标：名字 | 96px 大图（浅框是画布，虚线是 2 单位留白）| 24px、16px 像素对齐后的实际像素（硬像素放大）| 有实心版时实心版的同样三格
// 用法：pnpm sheet <名字前缀...> [--with a,b] [--weight light|regular|bold] [--radius sharp|0|1|2|3] [--dark] [--out file.png]
// - --with：一起渲染的邻居图标（完整名字），放在最后几行，用来比大小、轻重
// - 每页最多 24 行，多了拆成 file-2.png、file-3.png……；默认输出到 .sheets/<第一个前缀>.png
// 总览：pnpm sheet --grid [--fill] [名字前缀...]，不带前缀时是整个库；每格只有 24px、16px 的实际像素，用来快速找出要细看的图标
// 草稿：--dir <目录> 从别的目录读图标（候选稿放在 src/.drafts/，相对导入 '../geometry' 照常解析，又不会进网站和测试），
//   名字前缀在这个目录里匹配；--with 仍从库里取，可以把现在的版本当邻居放在一起比
// PNG 用 ImageMagick（magick，librsvg 渲染）生成
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { compareNames, iconsFrom } from '../src/icon-list.js'
import { solidify } from '../src/fill.js'
import { resolveOptions } from '../src/options.js'
import { hasFill, pathAttrs, pathsOf, setSolidify, svgAttrs } from '../src/render.js'
import { iconNames, loadIcons } from './icons.mjs'

setSolidify(solidify)

const args = process.argv.slice(2)
const flag = (name) => {
  const i = args.indexOf(`--${name}`)
  return i < 0 ? undefined : args.splice(i, 2)[1]
}
const bool = name => args.includes(`--${name}`) && !!args.splice(args.indexOf(`--${name}`), 1)
const dark = bool('dark')
const grid = bool('grid')
const gridFill = bool('fill')
const withNames = (flag('with') ?? '').split(',').filter(Boolean)
const weightId = flag('weight') ?? 'regular'
const radiusArg = flag('radius') ?? '2'
const outArg = flag('out')
const dir = flag('dir')
const prefixes = args
if (!grid && !prefixes.length && !withNames.length) {
  console.error('usage: pnpm sheet <name prefix...> [--with a,b] [--weight regular] [--radius 2] [--dark] [--out file.png]\n       pnpm sheet --grid [--fill] [name prefix...]')
  process.exit(1)
}
const out = outArg ?? join('.sheets', `${grid ? `grid${gridFill ? '-fill' : ''}${prefixes[0] ? `-${prefixes[0]}` : ''}` : (prefixes[0] ?? withNames[0]).replace(/\W+$/, '') || 'sheet'}.png`)
const { corner, weight } = resolveOptions({ radius: radiusArg === 'sharp' ? 'sharp' : Number(radiusArg), weight: weightId })

// 草稿目录里的图标名（文件名去掉 .js），按前缀筛
function draftNames() {
  const names = readdirSync(dir).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3))
    .filter(n => !prefixes.length || prefixes.some(p => n.startsWith(p))).sort(compareNames)
  if (!names.length)
    throw new Error(`no draft in ${dir}${prefixes.length ? ` starts with ${prefixes.join(' or ')}` : ''}`)
  return names
}
const main = dir ? draftNames() : prefixes.length || grid ? iconNames(prefixes) : []
const all = iconNames()
for (const n of withNames) {
  if (!all.includes(n))
    throw new Error(`--with: no icon named ${JSON.stringify(n)}`)
}
const neighbors = withNames.filter(n => dir || !main.includes(n))
const { byName } = await loadIcons(neighbors)
if (dir) {
  const mods = await Promise.all(main.map(n => import(pathToFileURL(resolve(dir, `${n}.js`)).href)))
  for (const icon of iconsFrom(main.map((n, i) => [n, mods[i]])).icons)
    byName.set(icon.name, icon)
}
else {
  for (const [n, icon] of (await loadIcons(main)).byName)
    byName.set(n, icon)
}
const rows = [...main.map(n => ({ name: n, neighbor: false })), ...neighbors.map(n => ({ name: n, neighbor: true }))]
const showFill = rows.some(r => hasFill(byName.get(r.name)))

const C = dark
  ? { bg: '#0e0e11', ink: '#f2f2f4', dim: '#8a8b94', guide: '#2a2a31', band: '#16161a' }
  : { bg: '#ffffff', ink: '#0e0e11', dim: '#6e6f78', guide: '#dcdce2', band: '#f4f4f6' }

// 行高 120：大图 96px（4×）上下各留 12；24px 一格 30 个原生像素 ×4；16px 一格 20 个原生像素 ×6
const ROW = 120
const LABEL_W = 300
const BIG = { px: 96, scale: 1, hint: 0 }
const P24 = { px: 24, scale: 4, hint: 24 }
const P16 = { px: 16, scale: 6, hint: 16 }
const COLS = [['outline', BIG], ['outline', P24], ['outline', P16], ...(showFill ? [['fill', BIG], ['fill', P24], ['fill', P16]] : [])]
const PER_PAGE = 24

const attrs = obj => Object.entries(obj).filter(([, v]) => v !== undefined).map(([k, v]) => `${k}="${v}"`).join(' ')
const doc = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${C.bg}"/>${body}</svg>`
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

// 一个图标放在 (x, y)、边长 size（原生像素）；hint 是像素对齐用的显示像素数，0 不对齐
function iconSvg(icon, variant, x, y, size, hint) {
  if (variant === 'fill' && !hasFill(icon))
    return ''
  const paths = pathsOf(icon, corner, weight, hint, variant)
  const body = paths.map(p => `<path ${attrs(pathAttrs(p))}/>`).join('')
  // 描边属性放在内层 <g> 上：librsvg 2.40 不把嵌套 <svg> 上的属性继承给子元素
  return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 24 24"><g color="${C.ink}" ${attrs(svgAttrs(weight.stroke, !!corner.sharp))}>${body}</g></svg>`
}

// 一列：所有行的同一种渲染，在原生分辨率下画出，再用 -scale（最近邻）放大到行高
function column([variant, { px, scale, hint }], page) {
  const rowH = ROW / scale
  const pad = (rowH - px) / 2
  const w = rowH
  const parts = page.map((r, i) => {
    const icon = byName.get(r.name)
    const y = i * rowH
    const band = r.neighbor ? `<rect y="${y}" width="${w}" height="${rowH}" fill="${C.band}"/>` : ''
    // 大图画上画布框和 2 单位留白线
    const guides = px === BIG.px && (variant === 'outline' || hasFill(icon))
      ? `<rect x="${pad + 0.5}" y="${y + pad + 0.5}" width="${px - 1}" height="${px - 1}" fill="none" stroke="${C.guide}"/>`
        + `<rect x="${pad + px / 12}" y="${y + pad + px / 12}" width="${px * 5 / 6}" height="${px * 5 / 6}" fill="none" stroke="${C.guide}" stroke-dasharray="3 3"/>`
      : ''
    return band + guides + iconSvg(icon, variant, pad, y + pad, px, hint)
  })
  return { svg: doc(w, page.length * rowH, parts.join('')), scale }
}

function labels(page) {
  const parts = page.map((r, i) => {
    const y = i * ROW
    const icon = byName.get(r.name)
    const notes = [r.neighbor && 'neighbor', showFill && !hasFill(icon) && 'no fill'].filter(Boolean).join(' · ')
    return (r.neighbor ? `<rect y="${y}" width="${LABEL_W}" height="${ROW}" fill="${C.band}"/>` : '')
      + `<text x="16" y="${y + ROW / 2 + 6}" font-family="Arial, sans-serif" font-size="17" fill="${C.ink}">${esc(r.name)}</text>`
      + (notes ? `<text x="16" y="${y + ROW / 2 + 28}" font-family="Arial, sans-serif" font-size="13" fill="${C.dim}">${notes}</text>` : '')
  })
  return doc(LABEL_W, page.length * ROW, parts.join(''))
}

function header() {
  const titles = ['', ...COLS.map(([v, { px }]) => `${v} ${px === BIG.px ? '96' : px}px`)]
  const w = LABEL_W + COLS.length * ROW
  const parts = titles.map((t, i) => `<text x="${i ? LABEL_W + (i - 1) * ROW + ROW / 2 : 16}" y="26" text-anchor="${i ? 'middle' : 'start'}" font-family="Arial, sans-serif" font-size="13" fill="${C.dim}">${t || `${corner.label} · ${weight.id}`}</text>`)
  return doc(w, 40, parts.join(''))
}

const tmp = mkdtempSync(join(tmpdir(), 'sheet-'))
mkdirSync(dirname(out), { recursive: true })
// librsvg：magick 默认可能把 SVG 交给 inkscape 等外部程序，版本不对就失败
const svgFile = (name, svg) => {
  const f = join(tmp, `${name}.svg`)
  writeFileSync(f, svg)
  return `rsvg:${f}`
}

// 总览（--grid）：整个库快速过一遍，每格是 24px 和 16px 像素对齐后的实际像素（都放大 3 倍）加名字，每页 10 × 12 个
// 先在原生分辨率画出所有图标，最近邻放大，再把名字（按最终分辨率画）叠上去
if (grid) {
  const [GC, GR, S] = [10, 12, 3]
  const [CW, CH] = [50, 36] // 原生像素：24 图标在 (2, 2)，16 图标在 (30, 6)，底下 8 行留给名字
  const variant = gridFill ? 'fill' : 'outline'
  const list = main.filter(n => variant === 'outline' || hasFill(byName.get(n)))
  const written = []
  for (let p = 0; p * GC * GR < list.length; p++) {
    const page = list.slice(p * GC * GR, (p + 1) * GC * GR)
    const rowsN = Math.ceil(page.length / GC)
    const [w, h] = [GC * CW, rowsN * CH]
    const icons = page.map((n, i) => {
      const [x, y] = [(i % GC) * CW, Math.floor(i / GC) * CH]
      const icon = byName.get(n)
      return iconSvg(icon, variant, x + 2, y + 2, 24, 24) + iconSvg(icon, variant, x + 30, y + 6, 16, 16)
    })
    const names = page.map((n, i) => {
      const [x, y] = [(i % GC) * CW * S, Math.floor(i / GC) * CH * S]
      const label = n.length > 24 ? `${n.slice(0, 23)}…` : n
      return `<text x="${x + 6}" y="${y + CH * S - 8}" font-family="Arial, sans-serif" font-size="12" fill="${C.dim}">${esc(label)}</text>`
    })
    const file = p ? out.replace(/(\.png)?$/, `-${p + 1}.png`) : out
    execFileSync('magick', [
      '-density', '96',
      svgFile(`grid-${p}`, doc(w, h, icons.join(''))),
      '-filter', 'point', '-scale', `${S * 100}%`,
      '-background', 'none', svgFile(`names-${p}`, `<svg xmlns="http://www.w3.org/2000/svg" width="${w * S}" height="${h * S}">${names.join('')}</svg>`),
      '-composite', '+repage', file,
    ])
    written.push(file)
  }
  rmSync(tmp, { recursive: true, force: true })
  console.log(`${list.length} icons (${variant} · ${corner.label} · ${weight.id}${dark ? ' · dark' : ''}), ${written.length} pages: ${written[0]} …`)
  process.exit(0)
}

// 邻居放在每一页的末尾，每页都有参照
const mainRows = rows.filter(r => !r.neighbor)
const neighborRows = rows.filter(r => r.neighbor)
const perPage = Math.max(1, PER_PAGE - neighborRows.length)
const pages = Array.from({ length: Math.max(1, Math.ceil(mainRows.length / perPage)) }, (_, i) => [...mainRows.slice(i * perPage, (i + 1) * perPage), ...neighborRows])
const written = []
pages.forEach((page, p) => {
  const file = p ? out.replace(/(\.png)?$/, `-${p + 1}.png`) : out
  const write = (name, svg) => svgFile(`${p}-${name}`, svg)
  const cols = COLS.map((c, i) => ({ ...column(c, page), i }))
  execFileSync('magick', [
    '-density', '96',
    write('header', header()),
    '(',
    write('labels', labels(page)),
    ...cols.flatMap(c => ['(', write(`col${c.i}`, c.svg), ...(c.scale > 1 ? ['-filter', 'point', '-scale', `${c.scale * 100}%`] : []), ')']),
    '+append',
    ')',
    '-append',
    '+repage',
    file,
  ])
  written.push(file)
})
rmSync(tmp, { recursive: true, force: true })
console.log(`${rows.length} icons (${corner.label} · ${weight.id}${dark ? ' · dark' : ''}): ${written.join(', ')}`)
