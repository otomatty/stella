// 文と動きの対応 (左にコード 13 行、右に図)
// 0 「コードでは、棚の本は、T の配列 items で受け取ります。」2 行目を明るくし、T の 4 か所に紫の下線、items に青の下線。
//   図に T の札 (T = Book) と、本の札 3 枚の「items」が出る。
// 1 「見た著者は、空の配列 seen に覚えます。」3 行目を明るくし、seen にピンクの下線。図に「seen」の箱が出てピンクの枠。
// 2 「残す本は、空の配列 result に入れます。」4 行目を明るくし、result にピンクの下線。図に「result」の箱が出て、枠が seen から移る。
// 3 「本を一冊ずつ取り出し、keyFn で著者を調べます。」6 行目を明るくし、key に青の下線。
//   図の星の庭にピンクの枠、「key」の札に森田が出る。
// 4 「seen に無い著者のときだけ、足す処理に進みます。」7 行目を明るくする。図の seen の箱にピンクの枠。
// 5 「著者を、seen に足します。」8 行目を明るくする。key の森田の札が seen の箱へ動く。
// 6 「本を、result に足します。」9 行目を明るくする。星の庭の札が result の箱へ動く。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,170,1110,x]、1 行 39px)
// 0: T の札 [1180,80,330,80]、items の札 [1180,230,210,84] [1420,230,210,84] [1660,230,210,84]。
// 1: seen の箱 [1180,475,700,130]、枠 [1172,467,716,146]。
// 2: result の箱 [1180,660,700,130]、枠 [1172,652,716,146]。seen の枠は消える。
// 3: 星の庭の枠 [1172,222,226,100]、key の札 [1260,350,150,60]。
// 4: seen の枠 [1172,467,716,146]。
// 5: seen の中に森田 [1204,510,150,60]。key の札は消える。
// 6: result の中に星の庭 [1204,683,210,84]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  appear,
  ArrayBox,
  BookChip,
  blue,
  Diagram,
  easeInOut,
  easeOut,
  firstOfEachLines,
  itemX,
  itemY,
  KeyChip,
  keyAt,
  lerp,
  MonoLabel,
  PinkFrame,
  pink,
  resultBox,
  resultSlot,
  seenBox,
  seenSlot,
  titles,
  TypeChip,
  useBeatProgress,
  useSeconds,
  violet,
} from "./seen-parts";

export default function SeenHow({ beats }: MotionProps) {
  const time = useSeconds();
  const progress = useBeatProgress(beats, [3.0, 2.2, 2.2, 3.0, 2.2, 2.2, 2.2]);
  const tag = easeOut(progress(0, 0, 0.4));
  const items = [0, 1, 2].map((index) => easeOut(progress(0, 0.4 + index * 0.3, 0.4)));
  const seen = easeOut(progress(1, 0, 0.5));
  const result = easeOut(progress(2, 0, 0.5));
  const seenFrame = easeOut(progress(1, 0.3, 0.3)) * (1 - easeOut(progress(2, 0, 0.3)));
  const seenFrame4 = easeOut(progress(4, 0, 0.3)) * (1 - easeOut(progress(5, 0, 0.3)));
  const resultFrame = easeOut(progress(2, 0.3, 0.3)) * (1 - easeOut(progress(3, 0, 0.3)));
  const bookFrame = easeOut(progress(3, 0, 0.3));
  const key = easeOut(progress(3, 0.9, 0.4));
  const moveKey = easeInOut(progress(5, 0.2, 0.8));
  const moveBook = easeInOut(progress(6, 0.2, 0.8));
  const keySlot = seenSlot(0);
  const bookSlot = resultSlot(0);

  const lit = [
    { at: beats[0].start, lines: [1] },
    { at: beats[1].start, lines: [2] },
    { at: beats[2].start, lines: [3] },
    { at: beats[3].start, lines: [5] },
    { at: beats[4].start, lines: [6] },
    { at: beats[5].start, lines: [7] },
    { at: beats[6].start, lines: [8] },
  ];

  return (
    <Diagram>
      <CodePane
        lines={firstOfEachLines}
        x={24}
        y={170}
        width={1110}
        fontSize={26}
        time={time}
        lit={lit}
        underlines={[
          { line: 1, text: "T", nth: 1, color: violet, from: beats[0].start, to: beats[1].start },
          { line: 1, text: "T", nth: 2, color: violet, from: beats[0].start, to: beats[1].start },
          { line: 1, text: "T", nth: 3, color: violet, from: beats[0].start, to: beats[1].start },
          { line: 1, text: "T", nth: 4, color: violet, from: beats[0].start, to: beats[1].start },
          { line: 1, text: "items", color: blue, from: beats[0].start, to: beats[1].start },
          { line: 2, text: "seen", color: pink, from: beats[1].start, to: beats[2].start },
          { line: 3, text: "result", color: pink, from: beats[2].start, to: beats[3].start },
          { line: 5, text: "key", color: blue, from: beats[3].start, to: beats[4].start },
        ]}
      />
      <g opacity={tag} transform={appear(1345, 120, tag)}>
        <rect
          x={1180}
          y={80}
          width={330}
          height={80}
          rx={20}
          fill="#fff"
          stroke={violet}
          strokeWidth={6}
        />
        <TypeChip x={1196} y={90} width={64} label="T" />
        <text
          x={1300}
          y={120}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily="JetBrains Mono"
          fontWeight={700}
          fontSize={40}
        >
          =
        </text>
        <TypeChip x={1336} y={90} width={156} label="Book" color={blue} />
      </g>
      <MonoLabel x={1180} y={215} text="items" opacity={items[0] ?? 0} />
      {titles.map((title, index) => (
        <BookChip
          key={title}
          x={itemX[index] ?? 0}
          y={itemY}
          title={title}
          opacity={items[index] ?? 0}
        />
      ))}
      <ArrayBox {...seenBox} name="seen" show={seen} frame={seenFrame + seenFrame4} />
      <ArrayBox {...resultBox} name="result" show={result} frame={resultFrame} />
      <PinkFrame x={itemX[0]} y={itemY} width={210} height={84} opacity={bookFrame} radius={22} />
      <MonoLabel x={1180} y={392} text="key" opacity={key * (1 - moveKey)} />
      <KeyChip x={keyAt.x} y={keyAt.y} label="森田" opacity={key * (1 - moveKey)} />
      <KeyChip
        x={lerp(keyAt.x, keySlot.x, moveKey)}
        y={lerp(keyAt.y, keySlot.y, moveKey)}
        label="森田"
        opacity={moveKey}
      />
      <BookChip
        x={lerp(itemX[0], bookSlot.x, moveBook)}
        y={lerp(itemY, bookSlot.y, moveBook)}
        title="星の庭"
        opacity={moveBook}
      />
    </Diagram>
  );
}
