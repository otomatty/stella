// 文と動きの対応 (左にコード、右に型の札と値の札)
// 0 「コードでは、ジャンルは Genre の型です。」1 行目を明るくし、Genre に紫の下線。すみれ色の型のパネルに 3 つのジャンルの札が出る。
// 1 「蔵書数の型は、picture と novel の二つだけを手で書きます。」2 行目を明るくし、手で書いた型に紫の下線。下のパネルに型の札が 2 つ出る。
// 2 「値も同じ二つなので、型検査は通ります。」3〜5 行目を明るくする。青の値の札が 2 つ出る。間にすみれ色の札「型検査は通る」が出る。
// 3 「ところが、案内書の guide は、蔵書数の型にありません。」1〜2 行目を明るくする。上の guide の札がピンクの枠になり、下の型の行に guide のピンクの破線の跡が出る。
// 4 「guide が抜けていても、エラーにはなりません。」4 行目を明るくする。値の行にも guide のピンクの破線の跡が出る。間の札がピンクの「抜けても通る」に替わる。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,260,976,251]、1 行 39px)
// 0: 型のパネル [1044,200,832,220]、札 [1068,262,250,60]・[1334,262,250,60]・[1600,262,250,60]。
// 1: 下のパネル [1044,490,832,220]、型の札 [1068,552,250,60]・[1334,552,250,60]。
// 2: 値の札 [1068,628,250,60]・[1334,628,250,60]、札「型検査は通る」 [1204,430,512,52]。
// 3: 上の guide の札 [1600,262,250,60] がピンク、型の行の跡 [1600,552,250,60]。
// 4: 値の行の跡 [1600,628,250,60]、札「抜けても通る」 [1204,430,512,52]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Banner,
  bottomY,
  Canvas,
  counts,
  Panel,
  pink,
  Tag,
  topY,
  useMotionTime,
  violet,
} from "./genre-parts";

const lines = [
  'type Genre = "picture" | "novel" | "guide";',
  "type Holdings = { picture: number; novel: number };",
  "const holdings: Holdings = {",
  "  picture: 12, novel: 30,",
  "};",
];

export default function HandTypeMisses({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.0, 1.4, 1.0, 1.4, 1.2]);
  const top = progress(0, 0.3, 0.9);
  const bottom = progress(1, 0.3, 0.9);
  const values = progress(2, 0.2, 0.8);
  const passed = progress(2, 0.5, 1.0);
  const hot = progress(3, 0.1, 0.5);
  const ghost = progress(3, 0.4, 0.9);
  const ghostValue = progress(4, 0.1, 0.6);
  const gap = progress(4, 0.3, 0.8);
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
          { at: beats[2].start, lines: [2, 3, 4] },
          { at: beats[3].start, lines: [0, 1] },
          { at: beats[4].start, lines: [3] },
        ]}
        underlines={[
          { line: 0, text: "Genre", color: violet, from: beats[0].start, to: beats[1].start },
          {
            line: 1,
            text: "{ picture: number; novel: number }",
            color: violet,
            from: beats[1].start,
            to: beats[2].start,
          },
        ]}
      />
      <Panel top={topY} title="型 Genre" color={violet} opacity={top} />
      <Tag genre="picture" top={topY} row={0} text='"picture"' kind="type" opacity={top} />
      <Tag genre="novel" top={topY} row={0} text='"novel"' kind="type" opacity={top} />
      <Tag genre="guide" top={topY} row={0} text='"guide"' kind="type" opacity={top} hot={hot} />
      <Panel top={bottomY} title="型 Holdings と値 holdings" color={violet} opacity={bottom} />
      <Tag
        genre="picture"
        top={bottomY}
        row={0}
        text="picture: number"
        kind="type"
        opacity={bottom}
      />
      <Tag genre="novel" top={bottomY} row={0} text="novel: number" kind="type" opacity={bottom} />
      <Tag genre="guide" top={bottomY} row={0} text="guide ✕" kind="ghost" opacity={ghost} />
      <Tag
        genre="picture"
        top={bottomY}
        row={1}
        text={`picture: ${counts.picture}`}
        kind="value"
        opacity={values}
      />
      <Tag
        genre="novel"
        top={bottomY}
        row={1}
        text={`novel: ${counts.novel}`}
        kind="value"
        opacity={values}
      />
      <Tag genre="guide" top={bottomY} row={1} text="guide ✕" kind="ghost" opacity={ghostValue} />
      <Banner text="型検査は通る" color={violet} opacity={passed * (1 - gap)} />
      <Banner text="抜けても通る" color={pink} opacity={gap} />
    </Canvas>
  );
}
