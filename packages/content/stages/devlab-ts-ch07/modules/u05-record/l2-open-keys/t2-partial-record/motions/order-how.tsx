// 文と動きの対応 (左にコード、右にジャンルの型の札と、注文の型・値の札)
// 0 「コードでは、ジャンルは Genre の型です。」1 行目を明るくする。上のパネルに 3 つのジャンルの札が出る。
// 1 「全ジャンルの冊数の型は、Record で作ります。」2 行目を明るくし、Record<Genre, number> に紫の下線。下のパネルの型の行に 3 つの札が出る。
// 2 「Record を Partial で包むと、どの項目も省略できます。」2 行目を Partial<Record<Genre, number>> に書き換え、Partial に紫の下線。3 つの札にピンクの「?」が付く。
// 3 「注文には、novel の 2 冊だけを書きます。」3 行目を明るくし、novel: 2 に青の下線。値の行に青い札 novel: 2 と、灰色の破線の空の枠 (picture・guide) が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,260,976,251]、1 行 39px)
// 0: 上のパネル [1044,200,832,220]、札 [1068,262,250,60]・[1334,262,250,60]・[1600,262,250,60]。
// 1: 型の札 [1068,552,250,60]・[1334,552,250,60]・[1600,552,250,60]。
// 2: 「?」 [1299,552,38,38]・[1565,552,38,38]・[1831,552,38,38]。
// 3: 値の札 novel: 2 [1334,628,250,60]、空の枠 [1068,628,250,60]・[1600,628,250,60]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  bottomY,
  Canvas,
  OptionalMark,
  Panel,
  Tag,
  topY,
  useMotionTime,
  violet,
  blue,
} from "./order-parts";

const lines = [
  'type Genre = "picture" | "novel" | "guide";',
  "type Order = Record<Genre, number>;",
  "const order: Order = { novel: 2 };",
];

export default function OrderHow({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.0, 1.2, 1.4, 1.4]);
  const genre = progress(0, 0.1, 0.6);
  const types = progress(1, 0.2, 0.7);
  const marks = progress(2, 0.4, 0.9);
  const values = progress(3, 0.2, 0.8);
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
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [1] },
          { at: beats[3].start, lines: [2] },
        ]}
        swaps={[
          {
            line: 1,
            to: "type Order = Partial<Record<Genre, number>>;",
            at: beats[2].start,
          },
        ]}
        underlines={[
          {
            line: 1,
            text: "Record<Genre, number>",
            color: violet,
            from: beats[1].start + 0.3,
            to: beats[2].start,
          },
          {
            line: 1,
            text: "Partial",
            color: violet,
            from: beats[2].start + 0.3,
            to: beats[3].start,
          },
          { line: 2, text: "novel: 2", color: blue, from: beats[3].start },
        ]}
      />
      <Panel top={topY} title="型 Genre" color={violet} opacity={genre} />
      <Tag genre="picture" top={topY} row={0} text='"picture"' kind="type" opacity={genre} />
      <Tag genre="novel" top={topY} row={0} text='"novel"' kind="type" opacity={genre} />
      <Tag genre="guide" top={topY} row={0} text='"guide"' kind="type" opacity={genre} />
      <Panel top={bottomY} title="型 Order と値 order" color={violet} opacity={types} />
      <Tag
        genre="picture"
        top={bottomY}
        row={0}
        text={marks > 0.5 ? "picture?: number" : "picture: number"}
        kind="type"
        opacity={types}
      />
      <Tag
        genre="novel"
        top={bottomY}
        row={0}
        text={marks > 0.5 ? "novel?: number" : "novel: number"}
        kind="type"
        opacity={types}
      />
      <Tag
        genre="guide"
        top={bottomY}
        row={0}
        text={marks > 0.5 ? "guide?: number" : "guide: number"}
        kind="type"
        opacity={types}
      />
      <OptionalMark genre="picture" top={bottomY} opacity={marks} />
      <OptionalMark genre="novel" top={bottomY} opacity={marks} />
      <OptionalMark genre="guide" top={bottomY} opacity={marks} />
      <Tag genre="picture" top={bottomY} row={1} text="picture" kind="empty" opacity={values} />
      <Tag genre="novel" top={bottomY} row={1} text="novel: 2" kind="value" opacity={values} />
      <Tag genre="guide" top={bottomY} row={1} text="guide" kind="empty" opacity={values} />
    </Canvas>
  );
}
