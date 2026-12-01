import { base, center, centerScale, fillParts } from '../calendar'
import { lock, visual } from '../symbols'
import { warning } from '../tone'
import { hole, knock } from '../solid'

// 日历 + 锁
export default ({ radius, stroke }) => [
  ...base(radius, stroke),
  ...warning(lock(center, centerScale * visual.lock, radius)),
]

// 实心：主体填实，居中的锁挖成一把实心的白锁——锁身整块挖掉，锁梁挖成一道弧，钥匙孔不画
// 把锁框、锁梁、钥匙孔都挖成细白线的话，锁身里还剩一块黑，24px 以下白线断断续续；位置、大小和描边版的锁一样
export const fill = ({ radius, stroke }) => {
  const { body, lines } = fillParts(radius, stroke)
  const [box, shackle] = lock(center, centerScale * visual.lock, radius)
  return [...body, hole(box), knock(shackle), ...lines]
}
