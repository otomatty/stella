// 文と動きの対応 (左にコード、右に図)。図は上に配列 policies (青のマスと紫のマス) が最初からある。
// 0 「最初の要素は、通常貸出の StandardLoan です。」2 行目の new StandardLoan() に青の下線。policy の印 (ピンク) がマス 0 を指して出る。
// 1 「通常貸出では、3 に 14 を足して 17 を返します。」6 行目の policy.dueDay(3) に青の下線。青の帯「StandardLoan の dueDay → 3 + 14 = 17」が出て、結果の枠とマス 0 の 17 が出る。
// 2 「次の要素は、短期貸出の ShortLoan です。」3 行目の new ShortLoan() に紫の下線。policy の印がマス 1 へ動き、帯は消える。
// 3 「短期貸出では、3 に 3 を足して 6 を返します。」6 行目に紫の下線。紫の帯「ShortLoan の dueDay → 3 + 3 = 6」が出て、結果のマス 1 に 6。
// 4 「二つの戻り値が、17、6 の順に並びます。」5 行目の dueDays にピンクの下線。札 dueDays が出て、結果の配列をピンクの枠で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,371]、1 行 45px)
// 配列 policies: 札 [1030,208,190,56]、枠 [1030,280,760,110]、マス 青 [1076,295,300,80]・紫 [1406,295,340,80]。
// 0: policy の印 (三角の頂点 [1226,394]、札 [1146,414,160,50])。
// 1: 帯 青 [1030,500,780,80]、結果の枠 [1030,700,420,110]、マス 0 [1082,715,140,80] (17)。
// 2: 印は中心 x 1576 へ動く。帯は消える。
// 3: 帯 紫 [1030,500,780,80]、マス 1 [1250,715,140,80] (6)。
// 4: 札 dueDays [1030,612,230,56]、結果の枠をピンクの枠 [1018,688,444,134] で囲む。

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
  ink,
  japanese,
  mono,
  monoStyle,
  NameTag,
  PoliciesRow,
  pink,
  popGroup,
  useMotionTime,
  violet,
  white,
} from "./loans-parts";

function Band({ color, label, p }: { color: string; label: string; p: number }) {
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

export default function LoansTrace({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.5, 1.8, 1.5, 1.8, 1.5]);
  const markerIn = easeOut(progress(0, 0.2, 0.6));
  const move = easeInOut(progress(2, 0.1, 0.7));
  const markerX = 1226 + (1576 - 1226) * move;
  const blueBand = Math.min(easeOut(progress(1, 0.2, 0.7)), 1 - progress(2, 0, 0.25));
  const violetBand = easeOut(progress(3, 0.2, 0.7));
  const resultFrame = easeOut(progress(1, 0.5, 1.0));
  const cell17 = easeOut(progress(1, 0.8, 1.3));
  const cell6 = easeOut(progress(3, 0.8, 1.3));
  const frameFocus = progress(4, 0.3, 0.7);
  const nameTag = easeOut(progress(4, 0.1, 0.6));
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
        ]}
        underlines={[
          {
            line: 1,
            text: "new StandardLoan()",
            color: blue,
            from: beats[0].start,
            to: beats[1].start,
          },
          {
            line: 5,
            text: "policy.dueDay(3)",
            color: blue,
            from: beats[1].start,
            to: beats[2].start,
          },
          {
            line: 2,
            text: "new ShortLoan()",
            color: violet,
            from: beats[2].start,
            to: beats[3].start,
          },
          {
            line: 5,
            text: "policy.dueDay(3)",
            color: violet,
            from: beats[3].start,
            to: beats[4].start,
          },
          { line: 4, text: "dueDays", color: pink, from: beats[4].start },
        ]}
      />
      <PoliciesRow />
      <g style={popGroup(markerIn, markerX, 430)}>
        <path
          d={`M${markerX} 394 L${markerX - 18} 416 L${markerX + 18} 416 Z`}
          fill={pink}
          strokeLinejoin="round"
        />
        <rect x={markerX - 80} y={414} width={160} height={50} rx={10} fill={pink} />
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
          policy
        </text>
      </g>
      <Band color={blue} label="StandardLoan の dueDay → 3 + 14 = 17" p={blueBand} />
      <Band color={violet} label="ShortLoan の dueDay → 3 + 3 = 6" p={violetBand} />
      <NameTag x={1030} y={612} w={230} h={56} color={ink} label="dueDays" p={nameTag} />
      <ArrayFrame x={1030} y={700} w={420} h={110} p={resultFrame} focus={frameFocus} />
      <Cell x={1082} y={715} w={140} h={80} color={blue} label="17" p={cell17} fontSize={44} />
      <Cell x={1250} y={715} w={140} h={80} color={violet} label="6" p={cell6} fontSize={44} />
    </Canvas>
  );
}
