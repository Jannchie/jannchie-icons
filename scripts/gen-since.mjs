// 生成 src/meta/since.json：每个图标第一次随哪个版本发布；和 src/meta/updated.json：最近一次改动随哪个版本发布。
// 可以反复运行（发版、加图标、改图标之后再跑一遍）。
// 用法：node scripts/gen-since.mjs           工作区里还没发布的图标、改动记成 "next"
//       node scripts/gen-since.mjs 0.22.0    发版前：记成要发的这个版本（pnpm meta 0.22.0）
//
// 做法：按版本从旧到新列出每个发布点 src/icons/ 下的文件，图标记在第一个包含它的版本上；
// 当前工作区里有、但还没进任何发布的图标记成 "next"（下一个版本）。
// 按文件名判断；改名的图标（登记在 src/aliases.js）取旧名、新名里最早出现的版本。
//
// 发布点：git 里的 v* 标签；另外 0.1.0 发到了 npm 但没有打标签——
// 它在 2026-10-07 02:41 UTC 发布，对应当时的最新提交 ec790d9（下一个提交 58b0ac4 晚了 20 分钟），这里写死。
import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { ALIASES } from '../src/aliases.js'
import { changedOutput, compareVersions, git, iconsAt } from './history.mjs'
import { iconNames } from './icons.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const NEXT = process.argv[2]?.replace(/^v/, '') ?? 'next'
if (NEXT !== 'next' && !/^\d+\.\d+\.\d+$/.test(NEXT)) {
  console.error(`not a x.y.z version: ${NEXT}`)
  process.exit(1)
}

const UNTAGGED = [{ version: '0.1.0', ref: 'ec790d9591837bfecb362adb6cb22bcf2e6a8399' }]

const tagged = git('tag', '--list', 'v*').split('\n').filter(t => /^v\d+\.\d+\.\d+$/.test(t)).map(t => ({ version: t.slice(1), ref: t }))
const releases = [...UNTAGGED, ...tagged].sort((a, b) => compareVersions(a.version, b.version))

const first = {}
for (const { version, ref } of releases) {
  for (const name of iconsAt(ref))
    first[name] ??= version
}
// 改名：旧名发布过的版本算到新名上
for (const [old, name] of Object.entries(ALIASES)) {
  if (first[old] && (!first[name] || compareVersions(first[old], first[name]) < 0))
    first[name] = first[old]
}
// 只收当前还在的图标（发布过又删掉、改名的不留）
// iconNames 已按名字排好序
const since = Object.fromEntries(iconNames().map(name => [name, first[name] ?? NEXT]))
writeFileSync(join(root, 'src/meta/since.json'), `${JSON.stringify(since, null, 2)}\n`)

// 最近一次更新的版本（src/meta/updated.json）：相邻两个发布点之间，图标的输出变了就记成后一个版本
// 和发版说明的「重画」同一个标准（history.mjs 的 changedOutput）：
// - 两边都有输出快照（v0.6.0 起）时只比哈希：共用模块改动带来的变化算，只改注释、加实心版不算；
//   实心版两边都有、且输出变了也算
// - 更早的版本没有快照，只能看图标文件改没改
// 工作区相对最新发布点的变化记成 NEXT（"next" 或命令行给的版本）；和加入版本相同（或更早）的不记
const steps = [...releases.map(r => ({ version: r.version, ref: r.ref })), { version: NEXT, ref: null }]
const last = {}
for (let i = 1; i < steps.length; i++) {
  const [prev, cur] = [steps[i - 1], steps[i]]
  const before = new Set(iconsAt(prev.ref))
  const changed = new Set([...changedOutput(prev.ref, cur.ref).names, ...changedOutput(prev.ref, cur.ref, 'fill').names])
  for (const name of changed) {
    if (before.has(name))
      last[name] = cur.version
  }
}
const updated = {}
for (const name of Object.keys(since)) {
  const v = last[name]
  if (v && since[name] !== 'next' && (v === 'next' || compareVersions(v, since[name]) > 0))
    updated[name] = v
}
writeFileSync(join(root, 'src/meta/updated.json'), `${JSON.stringify(updated, null, 2)}\n`)
console.log(`src/meta/updated.json: ${Object.keys(updated).length} icons updated after they were added`)

const counts = {}
const order = [...releases.map(r => r.version), NEXT]
for (const v of Object.values(since))
  counts[v] = (counts[v] ?? 0) + 1
console.log(`src/meta/since.json: ${Object.keys(since).length} icons`, Object.fromEntries(order.filter(v => counts[v]).map(v => [v, counts[v]])))
