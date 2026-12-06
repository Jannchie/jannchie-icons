import { crisp, rounded } from '../geometry'
import { dot, eye } from '../scene'
import { knock, solid } from '../solid'

// 骷髅交叉骨（剧毒）：半圆头顶 + 收窄的下颌，两只实心的眼窝；下面两根交叉的骨头，两头各一个骨节点
// 头顶半径 5.5（6.5–17.5），下颌 8.5–15.5、底边 15.5（横竖线都在 .5 上）；骨头从 (4.5, 15.5) 到 (19.5, 21)，在下颌下方 (12, 18.25) 交叉
// 下面两个骨节点的圆心在 21：墨迹离画布底 1.75（在 21.5 时只有 1.25）
const ends = [[4.5, 15.5], [19.5, 21], [19.5, 15.5], [4.5, 21]]
const crown = 'M6.5 12.5V8.5A5.5 5.5 0 0 1 17.5 8.5V12.5'
const jaw = radius => rounded([[17.5, 12.5], [15.5, 14], [15.5, 15.5], [8.5, 15.5], [8.5, 14], [6.5, 12.5]], crisp(radius), false)
const eyes = [eye(9.5, 10, 3), eye(14.5, 10, 3)]
const bones = [
  'M4.5 15.5L19.5 21',
  'M19.5 15.5L4.5 21',
  ...ends.map(([x, y]) => dot(x, y, 2.5)),
]

export default ({ radius }) => [
  crown,
  jaw(radius),
  ...eyes,
  ...bones,
]

// 实心：头骨（头顶 + 下颌）填实，两只眼窝挖成圆洞（尖角模式下也是圆的）；交叉骨照旧是线
export const fill = ({ radius }) => [
  solid(`${crown}${jaw(radius).replace(/^M[^A-Z]*/, '')}Z`),
  knock(eyes),
  ...bones,
]
