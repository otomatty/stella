// 文と動きの対応 (左にコード 9 行 fontSize 26、右に図)
// term の文 (2・4) は共通処理が画面を暗くして用語を出す。部品の beats には入らない (m0 = 文 0、m1 = 文 1、m2 = 文 3、m3 = 文 5)。
// 0 (m0) 「受け取った日数をクラスの中に入れます。」3 行目を明るくし、this.overdueDays に青の下線。
//   図に灰の枠「OverdueNotice の中」、小さな札 private、青の札 overdueDays、青のマス 3 が出る。
// 1 (m1) 「日数を読む処理はクラスの中にあります。」5 行目を明るくし、this.overdueDays に青の下線。
//   図に小さな札 public と紫の札 needsReminder() が出て、青の札から紫の札へ枠の中で矢印。
// 2 (term) 「private の日数は、このクラスの中で使います。」2 行目を明るくし、private にピンクの下線。小さな札 private がピンクの枠 (m1 の終わりから m2 の開始まで)。
// 3 (m2) 「public のメソッドは、外からも呼べます。」4 行目を明るくし、public にピンクの下線。小さな札 public がピンクの枠。
//   図に「受付」の見出しとマス「?」、受付から紫の札への矢印 (ピンク)。
// 4 (term) 「使える範囲を指定する語をアクセス修飾子と呼びます。」2・4 行目を明るくし、private と public の両方にピンクの下線、小さな札 2 枚ともピンクの枠 (m2 の終わりから m3 の開始まで)。
// 5 (m3) 「受付では、連絡が必要かをメソッドに聞きます。」9 行目を明るくし、notice.needsReminder() に紫の下線。受付からの矢印が紫になる。マスは「?」のまま。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,300,976,407]、1 行 39px)
// 0: 灰の枠 [1030,250,530,410]、小さな札 private [1070,322,150,38]、青の札 [1070,368,290,70]、青のマス [1385,358,110,90]。
// 1: 小さな札 public [1390,494,150,38]、紫の札 [1390,538,370,70]、矢印 (1215,442) → (1215,573) → (1376,573)。
// 2: private のピンクの枠 [1062,314,166,54]。
// 3: public のピンクの枠 [1382,486,166,54]、受付の見出し [1640,300,160,50]、マス [1640,370,160,90]、矢印 (1720,466) → (1720,528)。
// 5: 矢印が紫になる。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Arrow,
  appear,
  between,
  blue,
  Diagram,
  grey,
  ink,
  japanese,
  mono,
  monoStyle,
  NameTag,
  pink,
  SmallTag,
  useBeatProgress,
  useSeconds,
  ValueBox,
  violet,
} from "./notice-parts";

const codeLines = [
  "class OverdueNotice {",
  "  private overdueDays: number;",
  "  constructor(days: number) { this.overdueDays = days; }",
  "  public needsReminder(): boolean {",
  "    return this.overdueDays >= 3;",
  "  }",
  "}",
  "const notice = new OverdueNotice(3);",
  "notice.needsReminder();",
];

export default function NoticeBoundary({ beats }: MotionProps) {
  const time = useSeconds();
  const progress = useBeatProgress(beats);
  const start = (i: number) => beats[i].start;
  const end = (i: number) => beats[i].end;
  const frame = progress(0);
  const purple = progress(1);
  const arrowIn = progress(1, 0.4, 0.3);
  const receptionIn = progress(2);
  const callIn = progress(2, 0.4, 0.3);
  const callPurple = between(time, start(3));
  const privateFocus = Math.max(between(time, end(1), start(2)), between(time, end(2), start(3)));
  const publicFocus = between(time, start(2), start(3));

  return (
    <Diagram>
      <CodePane
        lines={codeLines}
        x={24}
        y={300}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: start(0), lines: [2] },
          { at: start(1), lines: [4] },
          { at: end(1), lines: [1] },
          { at: start(2), lines: [3] },
          { at: end(2), lines: [1, 3] },
          { at: start(3), lines: [8] },
        ]}
        underlines={[
          { line: 2, text: "this.overdueDays", color: blue, from: start(0), to: start(1) },
          { line: 4, text: "this.overdueDays", color: blue, from: start(1), to: end(1) },
          { line: 1, text: "private", color: pink, from: end(1), to: start(2) },
          { line: 3, text: "public", color: pink, from: start(2), to: start(3) },
          { line: 1, text: "private", color: pink, from: end(2), to: start(3) },
          { line: 8, text: "notice.needsReminder()", color: violet, from: start(3) },
        ]}
      />
      <g opacity={Math.min(1, frame * 1.5)} transform={appear(1295, 455, frame)}>
        <rect
          x={1030}
          y={250}
          width={530}
          height={410}
          rx={24}
          fill="#fff"
          stroke={grey}
          strokeWidth={6}
        />
        <text
          x={1060}
          y={282}
          dominantBaseline="central"
          fontFamily={japanese}
          fontSize={30}
          fontWeight={700}
        >
          <tspan fontFamily={mono} style={monoStyle}>
            OverdueNotice
          </tspan>
          <tspan> の中</tspan>
        </text>
      </g>
      <SmallTag x={1070} y={322} color={blue} label="private" show={frame} focus={privateFocus} />
      <NameTag x={1070} y={368} width={290} color={blue} label="overdueDays" show={frame} />
      <ValueBox x={1385} y={358} width={110} show={frame} label="3" color={blue} />
      <Arrow
        points={[
          [1215, 442],
          [1215, 573],
          [1376, 573],
        ]}
        color={ink}
        show={arrowIn}
      />
      <SmallTag x={1390} y={494} color={violet} label="public" show={purple} focus={publicFocus} />
      <NameTag x={1390} y={538} width={370} color={violet} label="needsReminder()" show={purple} />
      <g opacity={Math.min(1, receptionIn * 1.5)} transform={appear(1720, 400, receptionIn)}>
        <text
          x={1720}
          y={325}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={japanese}
          fontSize={40}
          fontWeight={700}
        >
          受付
        </text>
      </g>
      <ValueBox x={1640} y={370} width={160} show={receptionIn} label="?" color={grey} />
      <Arrow
        points={[
          [1720, 466],
          [1720, 528],
        ]}
        color={callPurple > 0.5 ? violet : publicFocus > 0.5 ? pink : grey}
        show={callIn}
      />
    </Diagram>
  );
}
