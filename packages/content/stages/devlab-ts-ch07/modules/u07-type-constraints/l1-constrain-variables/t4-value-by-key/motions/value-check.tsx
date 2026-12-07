// 文と動きの対応 (左にコード、右に値の札と型の札。前の場面と同じコードに、呼び出しを足す)
// 0 「ページ数に 400 を渡すと、value の型の number に入ります。」6 行目を明るくし、400 に青の下線。
//   青の札 400 が number の札へ矢印で入り、緑の ○ が付く。
// 1 「新しい本の pages は、400 になります。」7 行目を明るくする。下に「pages: 400」の青い札が出る。
// 2 「pages の欄の型は number なので、文字列は合いません。」8 行目を明るくし、"多い" に青の下線。
//   青の札 "多い" から number の札へ矢印、ピンクの ✕ と、ピンクの帯「number に合わない」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,230,976,~350]、1 行 39px)
// 0: 札 [1056,230,250,72]・[1400,230,250,72]、○ [1700,266,40,40]。
// 1: 「pages: 400」 [1056,400,380,72]。
// 2: 札 [1056,560,250,72]・[1400,560,250,72]、✕ [1700,596,40,40]、帯 [1056,660,380,52]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Arrow,
  blue,
  Canvas,
  Check,
  Cross,
  PinkTag,
  TypeChip,
  useMotionTime,
  ValueChip,
  violet,
} from "./value-parts";

const lines = [
  "function setField<T, K extends keyof T>(",
  "  item: T, key: K, value: T[K],",
  "): T {",
  "  return { ...item, [key]: value };",
  "}",
  'const ok = setField(book, "pages", 400);',
  "console.log(ok.pages); // => 400",
  'setField(book, "pages", "多い"); // number に合わない',
];

export default function ValueCheck({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [3.2, 2.4, 3.6]);
  const first = progress(0, 0.3, 0.9);
  const ok = progress(0, 1.2, 1.6);
  const result = progress(1, 0.3, 0.9);
  const second = progress(2, 0.3, 0.9);
  const bad = progress(2, 1.2, 1.7);
  return (
    <Canvas>
      <CodePane
        lines={lines}
        x={24}
        y={230}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [5] },
          { at: beats[1].start, lines: [6] },
          { at: beats[2].start, lines: [7] },
        ]}
        underlines={[
          { line: 5, text: "400", color: blue, from: beats[0].start + 0.3 },
          { line: 7, text: '"多い"', color: blue, from: beats[2].start + 0.3 },
        ]}
      />
      <ValueChip x={1056} y={230} width={250} label="400" opacity={first} />
      <Arrow x1={1316} x2={1390} y={266} opacity={first} />
      <TypeChip x={1400} y={230} width={250} label="number" color={violet} opacity={first} />
      <Check x={1720} y={266} opacity={ok} />
      <ValueChip x={1056} y={400} width={380} label="pages: 400" opacity={result} />
      <ValueChip
        x={1056}
        y={560}
        width={250}
        label={'"多い"'}
        opacity={second}
        family="Noto Sans JP"
      />
      <Arrow x1={1316} x2={1390} y={596} opacity={second} />
      <TypeChip x={1400} y={560} width={250} label="number" color={violet} opacity={second} />
      <Cross x={1720} y={596} opacity={bad} />
      <PinkTag x={1056} y={660} width={380} label="number に合わない" opacity={bad} />
    </Canvas>
  );
}
