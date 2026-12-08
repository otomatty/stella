// 文と動きの対応 (左にコード、右に型の札と値の札。前の場面の図が出たまま始まる)
// 0 「表示すると、guide の蔵書数は 8 です。」6 行目を明るくする。値の行の guide の札がピンクの枠になる。
// 1 「ここから、guide の行を抜いてみます。」4 行目を明るくし、guide: 8 を消した行に書き換える。値の行の guide の札がピンクの破線の跡に替わる。
// 2 「すると、コンパイルエラーになります。」3〜5 行目を明るくする。間にピンクの札「コンパイルエラー」が出る。
// 3 「Record にすると、この抜けに気づけます。」2 行目を明るくし、Record<Genre, number> に紫の下線。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,260,976,251]、1 行 39px)
// 0: 値の札 guide: 8 [1600,628,250,60] がピンクの枠。
// 1: 同じ位置に guide ✕ の跡。
// 2: 札「コンパイルエラー」 [1204,430,512,52]。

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
  "type Holdings = Record<Genre, number>;",
  "const holdings: Holdings = {",
  "  picture: 12, novel: 30, guide: 8,",
  "};",
  "console.log(holdings.guide); // => 8",
];

export default function RecordGenreCheck({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.2, 1.2, 1.0, 1.2]);
  const hot = progress(0, 0.3, 0.6);
  const gone = progress(1, 0.5, 1.0);
  const error = progress(2, 0.2, 0.7);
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
          { at: beats[0].start, lines: [5] },
          { at: beats[1].start, lines: [3] },
          { at: beats[2].start, lines: [2, 3, 4] },
          { at: beats[3].start, lines: [1] },
        ]}
        swaps={[{ line: 3, to: "  picture: 12, novel: 30,", at: beats[1].start + 0.3 }]}
        underlines={[
          {
            line: 1,
            text: "Record<Genre, number>",
            color: violet,
            from: beats[3].start,
          },
        ]}
      />
      <Panel top={topY} title="型 Genre" color={violet} />
      <Tag genre="picture" top={topY} row={0} text='"picture"' kind="type" />
      <Tag genre="novel" top={topY} row={0} text='"novel"' kind="type" />
      <Tag genre="guide" top={topY} row={0} text='"guide"' kind="type" />
      <Panel top={bottomY} title="型 Holdings と値 holdings" color={violet} />
      <Tag genre="picture" top={bottomY} row={0} text="picture: number" kind="type" />
      <Tag genre="novel" top={bottomY} row={0} text="novel: number" kind="type" />
      <Tag genre="guide" top={bottomY} row={0} text="guide: number" kind="type" />
      <Tag genre="picture" top={bottomY} row={1} text={`picture: ${counts.picture}`} kind="value" />
      <Tag genre="novel" top={bottomY} row={1} text={`novel: ${counts.novel}`} kind="value" />
      <Tag
        genre="guide"
        top={bottomY}
        row={1}
        text={`guide: ${counts.guide}`}
        kind="value"
        opacity={1 - gone}
        hot={hot}
      />
      <Tag genre="guide" top={bottomY} row={1} text="guide ✕" kind="ghost" opacity={gone} />
      <Banner text="コンパイルエラー" color={pink} opacity={error} />
    </Canvas>
  );
}
