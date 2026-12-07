// 文と動きの対応 (左にコード、右に図)。動画の文は 6 つで、6 つ目 (term) は beats に入らない。
// 0 「LABELS の pages を読んでみます。」7 行目を明るくし、LABELS.pages にピンクの下線。LABELS の札 (四つの枠に項目名と見出し) が出て、pages の枠にピンクの輪が付く。
// 1 「読めるのは、pages に付けた見出しです。」5 行目を明るくし、pages: "ページ数" に紫の下線。図は pages の枠の輪のまま。
// 2 「LABELS.pages の値は、ページ数です。」7 行目を明るくし、札の下に結果の札「ページ数」が出る。
// 3 「ほかの三つの項目も、同じように見出しを読めます。」ほかの三つの枠にピンクの輪が付く。
// 4 「項目が欠けるとどうなるかは、あとで詳しく見ます。」LABELS の札をピンクの枠で囲む。
// (term) 「Record のように、型を作る型を、ユーティリティ型と呼びます。」画面が暗くなり用語だけが出る。動きなし。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,180,976,446]、1 行 39px)
// 0: LABELS の札 [1044,240,832,190]、pages の枠 [1666,300,170,110] に輪。
// 1: 図は 0 のまま。
// 2: 結果の札 [1366,520,230,90]。
// 3: 輪 [1066,300,170,110]・[1266,300,170,110]・[1466,300,170,110]。
// 4: 囲み [1036,232,848,206]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Canvas,
  CardFrame,
  LabelSlot,
  Mono,
  bookNames,
  pink,
  recordLines,
  useMotionTime,
  violet,
  white,
} from "./record-parts";

const cardY = 240;

export default function RecordRead({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.8, 1.0, 1.0, 1.0, 1.0]);
  const read = progress(0);
  const result = progress(2);
  const others = progress(3);
  const frame = progress(4);
  return (
    <Canvas>
      <CodePane
        lines={recordLines}
        x={24}
        y={180}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [6] },
          { at: beats[1].start, lines: [4] },
          { at: beats[2].start, lines: [6] },
          { at: beats[3].start, lines: [2, 3, 4, 5] },
        ]}
        underlines={[
          { line: 6, text: "LABELS.pages", color: pink, from: beats[0].start, to: beats[1].start },
          {
            line: 4,
            text: 'pages: "ページ数"',
            color: violet,
            from: beats[1].start,
            to: beats[2].start,
          },
          { line: 6, text: "LABELS.pages", color: pink, from: beats[2].start, to: beats[3].start },
        ]}
      />
      <CardFrame y={cardY} color={violet} name="LABELS" opacity={Math.max(read, 0)} glow={frame} />
      {bookNames.map((n, i) => (
        <LabelSlot
          key={n}
          index={i}
          y={cardY}
          opacity={read}
          labelOpacity={1}
          ring={i === 3 ? read : others}
        />
      ))}
      <g opacity={result}>
        <rect
          x={1366}
          y={540}
          width={230}
          height={90}
          rx={20}
          fill={white}
          stroke={violet}
          strokeWidth={4}
        />
        <text
          x={1481}
          y={585}
          fontSize={40}
          fontWeight={700}
          fill={violet}
          textAnchor="middle"
          dominantBaseline="central"
        >
          ページ数
        </text>
        <Mono x={1316} y={585} size={36} fill={pink} anchor="middle">
          =
        </Mono>
      </g>
    </Canvas>
  );
}
