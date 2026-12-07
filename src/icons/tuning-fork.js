import { dot } from '../scene'

// 音叉：正放的 U 形叉（两根叉臂 x 9.25 / 14.75，从 y 2.75 到 10.25，底下半径 2.75 的半圆兜到 y 13）+ 竖柄（到 y 19.5）+ 柄尾一颗圆球（直径 3）
// + 叉臂两侧各一道振动弧（括号形，x 5.5 / 18.5 附近，y 3.5–9.5）
const fork = 'M9.25 2.75V10.25A2.75 2.75 0 0 0 14.75 10.25V2.75'
const stem = 'M12 13V19.75'
const ball = { ...dot(12, 20.25, 3), round: true }
const waves = ['M6 3.5C4.75 5.25 4.75 7.75 6 9.5', 'M18 3.5C19.25 5.25 19.25 7.75 18 9.5']

export default () => [fork, stem, ball, ...waves]

// 实心：音叉本来就是线，照旧
export const fill = () => [fork, stem, ball, ...waves]
