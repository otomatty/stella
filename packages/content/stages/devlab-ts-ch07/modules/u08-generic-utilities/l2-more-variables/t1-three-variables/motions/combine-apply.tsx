// 文と動きの対応 (左にコード、右に図)。コードの枠は [24,180,976,312] (fontSize 26、1 行 39px)。combine-how の図を引き継ぐ。
// 0 「題名の一覧と冊数の一覧を渡します。」3・4 行目を明るくし、titles と counts に青の下線。2 つの入力の札をピンクの輪で囲む。
// 1 「型引数は書かなくても、題名から T は string になります。」1 行目を明るくし、題名の配列に青の下線。titles の札の紫の T が「T = string」に替わる。
// 2 「冊数から、U は number になります。」2 行目を明るくし、冊数の配列に青の下線。counts の札の紫の U が「U = number」に替わる。
// 3 「format が文字列を返すので、V は string になります。」5 行目を明るくし、title + " x" + count に青の下線。
//   戻り値の札の紫の V が「V = string」に替わる。
// 4 「結果は、string の配列で受け取れます。」3 行目を明るくし、labels に青の下線。戻り値の札に青のチップ 2 つ (月の本 x2・星の本 x1) と青の labels。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 輪 [1036,142,848,346]。 1: 「T = string」 [1662,163,190,38]。 2: 「U = number」 [1662,343,190,38]。
// 3: 「V = string」 [1662,673,190,38]。
// 4: チップ [1068,760,250,66]・[1338,760,250,66]、labels [1200,692,120,36]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Canvas,
  Card,
  Chip,
  Mono,
  Tag,
  blue,
  cards,
  countList,
  ink,
  mute,
  pink,
  titleList,
  useMotionTime,
} from "./combine-parts";

const lines = [
  'const titles = ["月の本", "星の本"];',
  "const counts = [2, 1];",
  "const labels = combine(",
  "  titles, counts,",
  '  (title, count) => title + " x" + count,',
  ");",
];
const results = ["月の本 x2", "星の本 x1"] as const;

export default function CombineApply({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.4, 1.8, 1.6, 2, 1.6]);
  const ring = progress(0);
  const a = progress(1);
  const b = progress(2);
  const c = progress(3);
  const done = progress(4);
  return (
    <Canvas>
      <CodePane
        lines={lines}
        x={24}
        y={180}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [2, 3] },
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [1] },
          { at: beats[3].start, lines: [4] },
          { at: beats[4].start, lines: [2] },
        ]}
        underlines={[
          { line: 3, text: "titles", color: blue, from: beats[0].start, to: beats[1].start },
          { line: 3, text: "counts", color: blue, from: beats[0].start, to: beats[1].start },
          {
            line: 0,
            text: '["月の本", "星の本"]',
            color: blue,
            from: beats[1].start,
            to: beats[2].start,
          },
          { line: 1, text: "[2, 1]", color: blue, from: beats[2].start, to: beats[3].start },
          {
            line: 4,
            text: 'title + " x" + count',
            color: blue,
            from: beats[3].start,
            to: beats[4].start,
          },
          { line: 2, text: "labels", color: blue, from: beats[4].start },
        ]}
      />
      <Card {...cards.titles} color={blue} title="titles" />
      {titleList.map((text, i) => (
        <Chip key={text} x={1068 + 220 * i} y={cards.titles.y + 66} text={text} />
      ))}
      <Card {...cards.counts} color={blue} title="counts" />
      {countList.map((text, i) => (
        <Chip key={text} x={1068 + 220 * i} y={cards.counts.y + 66} text={text} />
      ))}
      <rect
        x={1036}
        y={142}
        width={848}
        height={346}
        rx={30}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={ring * (1 - a)}
      />
      <Tag right={1852} y={cards.titles.y + 13} width={60} opacity={1 - a}>
        T
      </Tag>
      <Tag right={1852} y={cards.titles.y + 13} width={190} opacity={a}>
        T = string
      </Tag>
      <Tag right={1852} y={cards.counts.y + 13} width={60} opacity={1 - b}>
        U
      </Tag>
      <Tag right={1852} y={cards.counts.y + 13} width={190} opacity={b}>
        U = number
      </Tag>
      <Card {...cards.format} color={mute} title="format" titleColor={blue} />
      <Tag right={1128} y={cards.format.y + 72} width={60}>
        T
      </Tag>
      <Tag right={1208} y={cards.format.y + 72} width={60}>
        U
      </Tag>
      <Mono x={1238} y={cards.format.y + 91} size={28} fill={ink}>
        →
      </Mono>
      <Tag right={1328} y={cards.format.y + 72} width={60}>
        V
      </Tag>
      <Card {...cards.result} color={ink} title="戻り値" />
      <Mono x={1200} y={cards.result.y + 32} size={28} fill={blue} opacity={done}>
        labels
      </Mono>
      <Tag right={1852} y={cards.result.y + 13} width={60} opacity={1 - c}>
        V
      </Tag>
      <Tag right={1852} y={cards.result.y + 13} width={190} opacity={c}>
        V = string
      </Tag>
      {results.map((text, i) => (
        <Chip
          key={text}
          x={1068 + 270 * i}
          y={cards.result.y + 100}
          width={250}
          text={text}
          opacity={done}
        />
      ))}
    </Canvas>
  );
}
