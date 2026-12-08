// 文と動きの対応 (左にコード、右に値の札と型の札)
// 0 「const で宣言した文字列の型は、その値だけです。」3 行目を明るくする。値のパネルに札 ROOM。型のパネルに札 Room: "中央"。
// 1 「as const を付けない数の配列は、number の配列の型になります。」4 行目を明るくする。値のパネルに札 SHELVES。型のパネルに札 Shelves: number[]。
// 2 「typeof は、定数の型をそのまま取り出します。」間に矢印と札「typeof」。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,260,976,236]、1 行 39px)
// 0: 値の札 [1068,262,250,60]、型の札 [1068,582,250,60]。
// 1: 値の札 [1334,262,250,60]、型の札 [1334,582,250,60]。
// 2: 矢印 [1432,380,56,120]、札 [1500,418,190,52]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Canvas,
  blue,
  bottomY,
  Panel,
  Tag,
  topY,
  TypeofArrow,
  useMotionTime,
  violet,
} from "./loan-parts";

const lines = [
  'const ROOM = "中央";',
  "const SHELVES = [3, 5, 8];",
  "type Room = typeof ROOM;",
  "type Shelves = typeof SHELVES;",
];

export default function LoanLiteral({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.2, 1.2, 1.2]);
  const first = progress(0, 0.3, 0.8);
  const second = progress(1, 0.3, 0.8);
  const arrow = progress(2, 0.3, 0.8);
  return (
    <Canvas>
      <CodePane
        lines={lines}
        x={24}
        y={260}
        width={976}
        fontSize={30}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 2] },
          { at: beats[1].start, lines: [1, 3] },
          { at: beats[2].start, lines: [2, 3] },
        ]}
      />
      <Panel top={topY} title="定数の値" color={blue} opacity={first} />
      <Tag col={0} top={topY} kind="value" text={'ROOM: "中央"'} opacity={first} />
      <Tag col={1} top={topY} kind="value" text="SHELVES: [3, 5, 8]" opacity={second} />
      <Panel top={bottomY} title="typeof で作った型" color={violet} opacity={first} />
      <Tag col={0} top={bottomY} kind="type" text={'Room: "中央"'} opacity={first} />
      <Tag col={1} top={bottomY} kind="type" text="Shelves: number[]" opacity={second} />
      <TypeofArrow opacity={arrow} />
    </Canvas>
  );
}
