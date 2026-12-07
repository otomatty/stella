// 文と動きの対応 (左にコード、右に型の札)。コードの枠は [24,260,976,~230] (fontSize 26、1 行 39px)。
// 0 「本の一覧に filter を使い、判定に Boolean を渡してみます。」4 行目を明るくし、Boolean に青の下線。
//   青い上のパネル「items の型」が出る。札は T (紫)・null・undefined (灰)。
// 1 「値から空欄を除いても、結果の型には null が残ります。」下のパネル「filter の結果の型」が出る。
//   札 3 つのうち null と undefined がピンクになる。
// 2 「null が入りうる配列は、T の配列として返せません。」3・4 行目を明るくし、T[] に紫の下線。間にピンクの札「T[] に代入できない」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 上のパネル [1044,200,832,200]、札 [1068,290,250,76]・[1334,290,250,76]・[1600,290,250,76]。
// 1: 下のパネル [1044,470,832,200]、札 [1068,560,250,76]・[1334,560,250,76]・[1600,560,250,76]。
// 2: 札 [1204,414,512,52]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Banner,
  Canvas,
  Chip,
  Panel,
  blue,
  bottomY,
  ink,
  pink,
  topY,
  useMotionTime,
  violet,
} from "./compact-parts";

const lines = [
  "function present<T>(",
  "  items: readonly (T | null | undefined)[],",
  "): T[] {",
  "  return items.filter(Boolean);",
  "}",
];

export default function BooleanWrong({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.4, 1.6, 1.6]);
  const upper = progress(0, 0.3, 0.8);
  const lower = progress(1, 0, 0.5);
  const hot = progress(1, 0.5, 0.9) > 0.5 ? 1 : 0;
  const banner = progress(2, 0.2, 0.6);
  return (
    <Canvas>
      <CodePane
        lines={lines}
        x={24}
        y={260}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [3] },
          { at: beats[2].start, lines: [2, 3] },
        ]}
        underlines={[
          { line: 3, text: "Boolean", color: blue, from: beats[0].start, to: beats[2].start },
          { line: 2, text: "T[]", color: violet, from: beats[2].start },
        ]}
      />
      <Panel top={topY} title="items の型" color={blue} opacity={upper} />
      <Chip top={topY} slot={0} label="T" kind="type" opacity={upper} />
      <Chip top={topY} slot={1} label="null" kind="nullish" opacity={upper} />
      <Chip top={topY} slot={2} label="undefined" kind="nullish" opacity={upper} />
      <Panel top={bottomY} title="filter の結果の型" color={ink} opacity={lower} />
      <Chip top={bottomY} slot={0} label="T" kind="type" opacity={lower} />
      <Chip top={bottomY} slot={1} label="null" kind="nullish" opacity={lower} hot={hot} />
      <Chip top={bottomY} slot={2} label="undefined" kind="nullish" opacity={lower} hot={hot} />
      <Banner text="T[] に代入できない" color={pink} opacity={banner} />
    </Canvas>
  );
}
