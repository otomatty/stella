// 文と動きの対応 (左にコード、右に図)
// 0 「コードでは、利用記録を配列に入れています。」2 行目を明るくし、this.passes (1 つ目) に青の下線。
//   図に青の札 passes と配列の枠、記録のマス「北 30」「南 45」が出る。
// 1 「開室から 30 分の時点で受付できるか調べます。」1 行目を明るくし、now にピンクの下線。図に札 now と値 30 が出る。
// 2 「filter に、期限が現在時刻より後という条件を書きます。」3 行目を明るくし、pass.expiresAt > now にピンクの下線。図の「判定」の枠が出る。
// 3 「北の期限は今と同じなので、この条件に当てはまりません。」3 行目のまま。判定に「30 > 30 → false」が出て、北のマスが灰色になる。
// 4 「南の期限は今より後なので、条件に当てはまります。」3 行目のまま。判定が「45 > 30 → true」に変わり、南のマスにピンクの枠。
// 5 「残った配列を、フィールドに入れ直します。」2 行目を明るくし、this.passes = に青の下線。北のマスが消え、南のマスが左に詰まる。
// 6 「残った件数は 1 件です。」5 行目を明るくし、this.passes.length に青の下線。図に札「件数」とマス 1 が出る。
// 7 「定員は 2 件です。」5 行目のまま、this.capacity に紫の下線。図に紫の札 capacity とマス 2 が出る。
// 8 「件数が定員より少ないので、true を返します。」5 行目のまま、< にピンクの下線。紫の見出し「戻り値」とマス true、式「1 < 2」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,300,976,326]、1 行 45px)
// 0: 青の札 [1030,330,250,70]、配列の枠 [1310,300,560,130]、マス [1360,320,140,90]・[1520,320,140,90]。
// 1: 札 now [1030,190,150,60]、値 [1200,190,120,60]。
// 2: 判定の枠 [1030,470,840,90]。
// 4: ピンクの枠 [1512,312,156,106]。
// 5: 南のマスが [1360,320,140,90] へ。
// 6: 件数の札 [1030,640,170,70]、マス [1220,630,110,90]。
// 7: 紫の札 [1360,640,250,70]、マス [1690,630,110,90]。
// 8: 紫の見出し [1030,770,250,70]、マス [1310,760,290,90]。「<」を件数と capacity のあいだ [1375,675] にピンクで出す。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  ArrayFrame,
  appear,
  blue,
  blueBox,
  cellSize,
  cellY,
  codeLines,
  codePane,
  Diagram,
  easeInOut,
  grey,
  ink,
  mono,
  NameTag,
  PassCell,
  pink,
  slotX,
  useBeatProgress,
  useSeconds,
  ValueBox,
  violet,
} from "./passes-parts";

export default function PassesFilterCount({ beats }: MotionProps) {
  const time = useSeconds();
  const progress = useBeatProgress(beats);
  const opening = progress(0);
  const nowIn = progress(1);
  const rowIn = progress(2);
  const north = progress(3, 0.3, 0.3);
  const falseIn = progress(3, 0.2, 0.3);
  const trueIn = progress(4, 0.2, 0.3);
  const southFrame = progress(4, 0.3, 0.3);
  const gone = progress(5, 0.2, 0.3);
  const slide = easeInOut(progress(5, 0.4, 0.5));
  const countIn = progress(6);
  const capIn = progress(7);
  const returned = progress(8);
  const exprIn = progress(8, 0.1, 0.3);
  const judgeGrey = progress(5, 0.3, 0);

  const southX = slotX[1] + (slotX[0] - slotX[1]) * slide;
  const judgeText = (text: string, show: number, color: string) => (
    <text
      x={1070}
      y={515}
      dominantBaseline="central"
      fontFamily={mono}
      style={{ fontVariantLigatures: "none" }}
      fontSize={44}
      fontWeight={700}
      opacity={show}
      fill={color}
    >
      {text}
    </text>
  );

  return (
    <Diagram>
      <CodePane
        lines={codeLines}
        {...codePane}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [2] },
          { at: beats[5].start, lines: [1] },
          { at: beats[6].start, lines: [4] },
        ]}
        underlines={[
          { line: 1, text: "this.passes", color: blue, from: beats[0].start, to: beats[1].start },
          { line: 0, text: "now", color: pink, from: beats[1].start, to: beats[2].start },
          {
            line: 2,
            text: "pass.expiresAt > now",
            color: pink,
            from: beats[2].start,
            to: beats[5].start,
          },
          { line: 1, text: "this.passes =", color: blue, from: beats[5].start, to: beats[6].start },
          {
            line: 4,
            text: "this.passes.length",
            color: blue,
            from: beats[6].start,
            to: beats[7].start,
          },
          {
            line: 4,
            text: "this.capacity",
            color: violet,
            from: beats[7].start,
            to: beats[8].start,
          },
          { line: 4, text: "<", color: pink, from: beats[8].start },
        ]}
      />
      <NameTag x={1030} y={330} width={250} color={blue} label="passes" isMono show={opening} />
      <ArrayFrame box={blueBox} show={opening} />
      <PassCell x={slotX[0]} opacity={opening * (1 - gone)} label="北 30" grey={north} />
      <PassCell x={southX} opacity={opening} label="南 45" />
      <rect
        x={slotX[1] - 8}
        y={cellY - 8}
        width={cellSize.width + 16}
        height={cellSize.height + 16}
        rx={20}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={southFrame * (1 - slide)}
      />
      <NameTag x={1030} y={190} width={150} color={ink} label="now" isMono show={nowIn} />
      <ValueBox x={1200} y={190} width={120} height={60} show={nowIn} label="30" size={36} />
      <g opacity={rowIn} transform={appear(1450, 515, rowIn)}>
        <rect
          x={1030}
          y={470}
          width={840}
          height={90}
          rx={18}
          fill="#FFFFFF"
          stroke={judgeGrey > 0.5 ? grey : pink}
          strokeWidth={5}
        />
        <text
          x={1830}
          y={515}
          textAnchor="end"
          dominantBaseline="central"
          fontFamily="Noto Sans JP"
          fontSize={34}
          fontWeight={700}
          fill="#6B6B76"
        >
          判定
        </text>
      </g>
      {judgeText("30 > 30  →  false", falseIn * (1 - trueIn), ink)}
      {judgeText("45 > 30  →  true", trueIn, ink)}
      <NameTag
        x={1030}
        y={640}
        width={170}
        color={blue}
        label="件数"
        isMono={false}
        show={countIn}
      />
      <ValueBox x={1220} y={630} width={110} show={countIn} label="1" color={blue} />
      <NameTag x={1420} y={640} width={250} color={violet} label="capacity" isMono show={capIn} />
      <ValueBox x={1690} y={630} width={110} show={capIn} label="2" color={violet} />
      <NameTag
        x={1030}
        y={770}
        width={250}
        color={violet}
        label="戻り値"
        isMono={false}
        show={returned}
      />
      <ValueBox x={1310} y={760} width={290} show={returned} label="true" color={violet} />
      <text
        x={1375}
        y={675}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily={mono}
        style={{ fontVariantLigatures: "none" }}
        fontSize={44}
        fontWeight={700}
        fill={pink}
        opacity={exprIn}
      >
        &lt;
      </text>
    </Diagram>
  );
}
