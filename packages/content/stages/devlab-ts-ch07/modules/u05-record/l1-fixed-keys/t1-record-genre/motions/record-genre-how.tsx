// 文と動きの対応 (左にコード、右に型の札と値の札。前の場面の図が出たまま始まる)
// 0 「手で書いた型を、Record に替えます。」2 行目を Record<Genre, number> に書き換え、Record に紫の下線。
// 1 「一つ目は、ジャンルの型です。」2 行目の Genre に紫の下線。上の型のパネルの 3 つの札がそろい、下の型の行の guide の跡が guide: number の札に替わる。
// 2 「二つ目は、蔵書数の型の number です。」2 行目の number に紫の下線。下の型の 3 つの札がピンクの枠になる。
// 3 「Record は、ジャンルの三つの項目を、それぞれ持つ型を作ります。」2 行目全体に紫の下線。札の枠が戻り、間にすみれ色の札「三つの項目をもつ」が出る。
// 4 「値にも、三つのジャンルの蔵書数を書きます。」4 行目に guide: 8 を書き足す。値の行の guide の跡が青の札 guide: 8 に替わる。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,260,976,251]、1 行 39px)
// 1: 型の札 [1068,552,250,60]・[1334,552,250,60]・[1600,552,250,60]。
// 2: 3 の札がピンクの枠。
// 3: 札「三つの項目をもつ」 [1204,430,512,52]。
// 4: 値の札 [1068,628,250,60]・[1334,628,250,60]・[1600,628,250,60]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Banner,
  bottomY,
  Canvas,
  counts,
  Panel,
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

export default function RecordGenreHow({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.0, 1.0, 1.0, 1.6, 1.2]);
  const guideType = progress(1, 0.3, 0.9);
  const hotOn = progress(2, 0.2, 0.5);
  const hotOff = progress(3, 0.1, 0.4);
  const hot = hotOn * (1 - hotOff);
  const banner = progress(3, 0.4, 0.9);
  const guideValue = progress(4, 0.3, 0.9);
  const bannerOut = progress(4, 0, 0.4);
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
          { at: beats[0].start, lines: [1] },
          { at: beats[4].start, lines: [3] },
        ]}
        swaps={[
          { line: 1, to: "type Holdings = Record<Genre, number>;", at: beats[0].start },
          { line: 3, to: "  picture: 12, novel: 30, guide: 8,", at: beats[4].start },
        ]}
        underlines={[
          {
            line: 1,
            text: "Record",
            color: violet,
            from: beats[0].start + 0.3,
            to: beats[1].start,
          },
          { line: 1, text: "Genre", color: violet, from: beats[1].start, to: beats[2].start },
          { line: 1, text: "number", color: violet, from: beats[2].start, to: beats[3].start },
          {
            line: 1,
            text: "Record<Genre, number>",
            color: violet,
            from: beats[3].start,
            to: beats[4].start,
          },
        ]}
      />
      <Panel top={topY} title="型 Genre" color={violet} />
      <Tag genre="picture" top={topY} row={0} text='"picture"' kind="type" />
      <Tag genre="novel" top={topY} row={0} text='"novel"' kind="type" />
      <Tag genre="guide" top={topY} row={0} text='"guide"' kind="type" />
      <Panel top={bottomY} title="型 Holdings と値 holdings" color={violet} />
      <Tag genre="picture" top={bottomY} row={0} text="picture: number" kind="type" hot={hot} />
      <Tag genre="novel" top={bottomY} row={0} text="novel: number" kind="type" hot={hot} />
      <Tag
        genre="guide"
        top={bottomY}
        row={0}
        text="guide ✕"
        kind="ghost"
        opacity={1 - guideType}
      />
      <Tag
        genre="guide"
        top={bottomY}
        row={0}
        text="guide: number"
        kind="type"
        opacity={guideType}
        hot={hot}
      />
      <Tag genre="picture" top={bottomY} row={1} text={`picture: ${counts.picture}`} kind="value" />
      <Tag genre="novel" top={bottomY} row={1} text={`novel: ${counts.novel}`} kind="value" />
      <Tag
        genre="guide"
        top={bottomY}
        row={1}
        text="guide ✕"
        kind="ghost"
        opacity={1 - guideValue}
      />
      <Tag
        genre="guide"
        top={bottomY}
        row={1}
        text={`guide: ${counts.guide}`}
        kind="value"
        opacity={guideValue}
      />
      <Banner text="三つの項目をもつ" color={violet} opacity={banner * (1 - bannerOut)} />
    </Canvas>
  );
}
