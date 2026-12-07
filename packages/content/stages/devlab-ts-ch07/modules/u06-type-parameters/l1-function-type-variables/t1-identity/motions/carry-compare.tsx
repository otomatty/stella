// 文と動きの対応 (左にコード、右に図)
// 0 「同じ本を、二つの関数に入れてみます。」1・2 行目を明るくする。図に変数 back・kept の札を出す。
// 1 「アンノウンで受けた back の型は、アンノウンのままです。」1 行目を明るくする。back の右に灰色の unknown の欄。
// 2 「T で受けた kept の型は、Book です。」2 行目を明るくする。kept の右に青の Book の欄。
// 3 「kept の title は、そのまま読めます。」3 行目を明るくする。kept の行をピンクの枠で囲み、右に「星の庭」。
// 4 「Book の変数にも、そのまま入れられます。」4 行目を明るくする。same の行と青の Book の欄が出て、
//   kept の欄から same の欄へピンクの矢印、枠が same の行へ移る。
// (用語「ジェネリクス」の文) 共通処理が画面を暗くして用語を重ねる (部品の beats に入らない)。暗い間に back の行が薄くなり、
//   kept と same の行が残る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,360,976,236]、1 行 45px)
// 0: back の札 [1080,260,220,90]、kept の札 [1080,440,220,90]。
// 1: 0 に unknown の欄 [1430,273,240,64]、矢印 [1310,285,110,40]。
// 2: 1 に Book の欄 [1430,453,240,64]、矢印 [1310,465,110,40]。
// 3: 2 に枠 [1060,425,640,120]、「星の庭」 [1700,455,170,60]。
// 4: 3 に same の札 [1080,620,220,90]、Book の欄 [1430,633,240,64]、矢印 [1550,520,20,110]、枠は [1060,605,640,120] へ。
// 用語の文のあと: back の行が不透明度 0.3、枠なし。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  appear,
  blue,
  Diagram,
  easeOut,
  HArrow,
  lerp,
  midGrey,
  mono,
  monoStyle,
  pink,
  SvgChip,
  useBeatProgress,
  useSeconds,
} from "./bag-parts";

const lines = [
  "const back = carryUnknown(book);",
  "const kept = carry(book);",
  "console.log(kept.title); // => 星の庭",
  "const same: Book = kept;",
];
const unknownGrey = "#5B5B66";

function NameCard({ name, y, show }: { name: string; y: number; show: number }) {
  return (
    <g opacity={show} transform={appear(1190, y + 45, show)}>
      <rect
        x={1080}
        y={y}
        width={220}
        height={90}
        rx={22}
        fill="#F1F1F4"
        stroke={midGrey}
        strokeWidth={6}
      />
      <text
        x={1190}
        y={y + 45}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily={mono}
        fontWeight={700}
        fontSize={44}
        style={monoStyle}
      >
        {name}
      </text>
    </g>
  );
}

export default function CarryCompare({ beats }: MotionProps) {
  const time = useSeconds();
  const progress = useBeatProgress(beats, [1.6, 2.4, 2.0, 2.0, 2.4]);
  const cards = easeOut(progress(0, 0.3, 0.4));
  const unknownIn = easeOut(progress(1, 0.5, 0.4));
  const bookIn = easeOut(progress(2, 0.4, 0.4));
  const frameB = easeOut(progress(3, 0.2, 0.3)) * (1 - easeOut(progress(4, 0, 0.2)));
  const result = easeOut(progress(3, 0.6, 0.3));
  const rowC = easeOut(progress(4, 0.3, 0.4));
  const link = progress(4, 0.7, 0.4);
  const frameC = easeOut(progress(4, 0.9, 0.3));
  // 用語の文は beats に入らないので、前の文の終わりから数える。
  const termAt = beats[4].end + 0.3;
  const afterTerm = Math.min(1, Math.max(0, (time - termAt) / 0.4));
  const dimA = 1 - 0.7 * easeOut(afterTerm);
  const frameCOut = frameC * (1 - easeOut(afterTerm));
  const frameBOut = frameB;

  return (
    <Diagram>
      <CodePane
        lines={lines}
        x={24}
        y={360}
        width={976}
        fontSize={30}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1] },
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [1] },
          { at: beats[3].start, lines: [2] },
          { at: beats[4].start, lines: [3] },
          { at: termAt, lines: [1, 2, 3] },
        ]}
      />
      <g opacity={dimA}>
        <NameCard name="back" y={260} show={cards} />
        <HArrow x1={1310} x2={1420} y={305} draw={unknownIn} />
        <SvgChip
          x={1430}
          y={273}
          width={240}
          label="unknown"
          color={unknownGrey}
          fontSize={36}
          opacity={unknownIn}
        />
      </g>
      <NameCard name="kept" y={440} show={cards} />
      <HArrow x1={1310} x2={1420} y={485} draw={bookIn} />
      <SvgChip x={1430} y={453} width={240} label="Book" color={blue} opacity={bookIn} />
      <text
        x={1785}
        y={485}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={44}
        fontWeight={700}
        opacity={result}
      >
        星の庭
      </text>
      <NameCard name="same" y={620} show={rowC} />
      <HArrow x1={1310} x2={1420} y={665} draw={rowC} />
      <SvgChip x={1430} y={633} width={240} label="Book" color={blue} opacity={rowC} />
      <g
        opacity={Math.min(1, link * 3)}
        stroke={pink}
        strokeWidth={8}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        <path d={`M1550 522 V${lerp(522, 626, link)}`} />
        <path
          d={`M1532 ${lerp(522, 626, link) - 22} L1550 ${lerp(522, 626, link)} L1568 ${lerp(522, 626, link) - 22}`}
        />
      </g>
      <rect
        x={1060}
        y={425}
        width={640}
        height={120}
        rx={18}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={frameBOut}
      />
      <rect
        x={1060}
        y={605}
        width={640}
        height={120}
        rx={18}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={frameCOut}
      />
    </Diagram>
  );
}
