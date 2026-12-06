import { circle, rounded } from '../geometry'
import { stacked } from '../solid'
import { mirror } from '../transform'

// 蜻蜓：俯视（同 bee、butterfly）。实心的圆脑袋（圆心 (12, 4.25)、半径 1.75，墨迹顶离画布顶 1.75）+ 实心的胸（10.75–13.25 × 5.5–12 的圆头短条，和脑袋连成一截）
// + 一根细长的腹部（一条线，从胸底下一直到 21.5）+ 两对窄长的翅膀：翅根都落在胸的两侧，前翅往外上方斜（翅尖到 (21.25, 5)），后翅往外下方斜（翅尖到 (20.75, 13.25)）
// 细长的身子 + 两对平展的窄翅是蜻蜓的记号：和圆胖带条纹的 bee、大翅膀的 butterfly 区分开
const fore = 'M13 7.25C15.5 5 19.75 3.75 21.25 5C22.25 6.5 17.5 9 13 9'
const hind = 'M13 10C16.5 10 20.5 11.5 20.75 13.25C21 15 16 13.75 13 11.5'
const fores = [fore, mirror(fore)]
const hinds = [hind, mirror(hind)]
const head = `${circle(12, 4.25, 1.75)}Z`
const thorax = rounded([[10.75, 5.5], [13.25, 5.5], [13.25, 12], [10.75, 12]], 1.25)
const abdomen = 'M12 12V21.5'

export default () => [{ d: head, fill: true }, { d: thorax, fill: true }, abdomen, ...fores, ...hinds]

// 实心：后翅、前翅（都封口）、头胸从后往前叠，每块在后面的块上让出缝；腹部照旧是线
export const fill = () => [...stacked(hinds.map(d => `${d}Z`), fores.map(d => `${d}Z`), [thorax, head]), abdomen]
