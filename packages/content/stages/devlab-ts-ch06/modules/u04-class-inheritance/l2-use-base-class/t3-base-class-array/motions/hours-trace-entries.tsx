// 文と動きの対応 (左にコード、右に図)。図は上に配列 hours (青のマスと紫のマス) が最初からある。
// 0 「最初の entry には、通常の値が入ります。」2 行目の new DeskHours() に青の下線。entry の印 (ピンク) がマス 0 を指して出る。
// 1 「親のメソッドが動き、17 が返ります。」6 行目の entry.closingHour() に青の下線。青のメソッドの札「DeskHours の closingHour → 17」が出て、結果の枠とマス 0 の 17 が出る。
// 2 「次の entry には、週末の値が入ります。」3 行目の new WeekendHours() に紫の下線。entry の印がマス 1 へ動き、メソッドの札は消える。
// 3 「子が上書きしたメソッドが動き、18 が返ります。」6 行目に紫の下線。紫のメソッドの札「WeekendHours の closingHour → 17 + 1 = 18」が出て、結果のマス 1 に 18。
// 4 「map は、各要素の結果を新しい配列に入れます。」5 行目の hours.map にピンクの下線。結果の配列をピンクの枠で囲む。
// 5 「closingHours の中身は、17、18 の順です。」5 行目の closingHours にピンクの下線。名前の札 closingHours が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,371]、1 行 45px)
// 配列 hours: 札 [1030,208,150,56]、枠 [1030,280,760,110]、マス 青 [1076,295,270,80]・紫 [1376,295,340,80]。
// 0: entry の印 (三角の頂点 [1211,394]、札 [1146,414,130,50])。
// 1: 0 に メソッドの札 青 [1030,500,780,80]、結果の枠 [1030,700,420,110]、マス 0 [1082,715,140,80] (17)。
// 2: 印は中心 x 1546 へ動く。札は消える。
// 3: 札 紫 [1030,500,780,80]、マス 1 [1250,715,140,80] (18)。
// 4: 結果の枠をピンクの枠 [1018,688,444,134] で囲む。
// 5: 札 closingHours [1030,612,300,56]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  ArrayFrame,
  blue,
  Canvas,
  Cell,
  codeLines,
  codePane,
  easeInOut,
  easeOut,
  HoursRow,
  ink,
  japanese,
  mono,
  monoStyle,
  NameTag,
  pink,
  popGroup,
  useMotionTime,
  violet,
  white,
} from "./hours-parts";

function MethodCard({ color, label, p }: { color: string; label: string; p: number }) {
  return (
    <g style={popGroup(p, 1420, 540)}>
      <rect x={1030} y={500} width={780} height={80} rx={14} fill={color} />
      <text
        x={1420}
        y={541}
        fontSize={30}
        fontFamily={`${mono}, ${japanese}`}
        fontWeight={700}
        fill={white}
        textAnchor="middle"
        dominantBaseline="central"
        style={monoStyle}
      >
        {label}
      </text>
    </g>
  );
}

export default function HoursTraceEntries({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.5, 1.8, 1.5, 1.8, 1.5, 1.5]);
  const markerIn = easeOut(progress(0, 0.2, 0.6));
  const move = easeInOut(progress(2, 0.1, 0.7));
  const markerX = 1211 + (1546 - 1211) * move;
  const blueCard = Math.min(easeOut(progress(1, 0.2, 0.7)), 1 - progress(2, 0, 0.25));
  const violetCard = easeOut(progress(3, 0.2, 0.7));
  const resultFrame = easeOut(progress(1, 0.5, 1.0));
  const cell17 = easeOut(progress(1, 0.8, 1.3));
  const cell18 = easeOut(progress(3, 0.8, 1.3));
  const frameFocus = progress(4, 0.3, 0.7);
  const nameTag = easeOut(progress(5, 0.2, 0.7));
  return (
    <Canvas>
      <CodePane
        lines={codeLines}
        {...codePane}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [5] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [5] },
          { at: beats[4].start, lines: [4] },
          { at: beats[5].start, lines: [4] },
        ]}
        underlines={[
          {
            line: 1,
            text: "new DeskHours()",
            color: blue,
            from: beats[0].start,
            to: beats[1].start,
          },
          {
            line: 5,
            text: "entry.closingHour()",
            color: blue,
            from: beats[1].start,
            to: beats[2].start,
          },
          {
            line: 2,
            text: "new WeekendHours()",
            color: violet,
            from: beats[2].start,
            to: beats[3].start,
          },
          {
            line: 5,
            text: "entry.closingHour()",
            color: violet,
            from: beats[3].start,
            to: beats[4].start,
          },
          { line: 4, text: "hours.map", color: pink, from: beats[4].start, to: beats[5].start },
          { line: 4, text: "closingHours", color: pink, from: beats[5].start },
        ]}
      />
      <HoursRow />
      <g style={popGroup(markerIn, markerX, 430)}>
        <path
          d={`M${markerX} 394 L${markerX - 18} 416 L${markerX + 18} 416 Z`}
          fill={pink}
          strokeLinejoin="round"
        />
        <rect x={markerX - 65} y={414} width={130} height={50} rx={10} fill={pink} />
        <text
          x={markerX}
          y={440}
          fontSize={30}
          fontFamily={mono}
          fontWeight={700}
          fill={white}
          textAnchor="middle"
          dominantBaseline="central"
          style={monoStyle}
        >
          entry
        </text>
      </g>
      <MethodCard color={blue} label="DeskHours の closingHour → 17" p={blueCard} />
      <MethodCard color={violet} label="WeekendHours の closingHour → 17 + 1 = 18" p={violetCard} />
      <NameTag x={1030} y={612} w={300} h={56} color={ink} label="closingHours" p={nameTag} />
      <ArrayFrame x={1030} y={700} w={420} h={110} p={resultFrame} focus={frameFocus} />
      <Cell x={1082} y={715} w={140} h={80} color={blue} label="17" p={cell17} fontSize={44} />
      <Cell x={1250} y={715} w={140} h={80} color={violet} label="18" p={cell18} fontSize={44} />
    </Canvas>
  );
}
