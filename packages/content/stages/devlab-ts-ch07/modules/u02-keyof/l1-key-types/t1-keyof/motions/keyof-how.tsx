// 文と動きの対応 (左にコード、右に図)
// 0 「コードでは、本の型は Book です。」1〜6 行目を明るくし、Book に青の下線。青い札 Book (四つの枠に名前と型) が出る。
// 1 「keyof を付けて、BookKey という型を作ります。」7 行目を明るくし、keyof Book にすみれ色の下線。空のすみれ色の札 BookKey が出る。
// 2 「Book の四つの項目名が、札になって取り出されます。」四つの項目名の札が Book の枠から BookKey の札へ下りる。
// 3 「札は、縦棒でつながったユニオン型に並びます。」札の間に縦棒が出る。
// 4 「値を経由する keyof typeof と違い、型に直接 keyof を付けました。」右下に「これまで」「今回」の 2 行が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,180,976,446]、1 行 39px)
// 0: Book の札 [1044,170,832,190]。
// 1: BookKey の札 [1044,420,832,190]。
// 2: 札 [1066,495,170,80]・[1266,495,170,80]・[1466,495,170,80]・[1666,495,170,80]。
// 3: 縦棒 [1245,520,20,30]・[1445,520,20,30]・[1645,520,20,30]。
// 4: 比較 [1044,690,832,150]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  CardFrame,
  Canvas,
  Mono,
  NameChip,
  Slot,
  blue,
  bookNames,
  grey,
  mute,
  slotX,
  useMotionTime,
  violet,
} from "./keyof-parts";

const lines = [
  "type Book = {",
  "  id: number;",
  "  title: string;",
  "  author: string;",
  "  pages: number;",
  "};",
  "type BookKey = keyof Book;",
];

export default function KeyofHow({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.6, 0.6, 1.6, 1.0, 1.0]);
  const book = progress(0);
  const key = progress(1);
  const fly = progress(2, 0, 0.8);
  const bars = progress(3);
  const compare = progress(4, 0, 0.4);
  const compare2 = progress(4, 0.6, 1.0);
  const cy = 285 + (535 - 285) * fly;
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
          { at: beats[0].start, lines: [0, 1, 2, 3, 4, 5] },
          { at: beats[1].start, lines: [6] },
        ]}
        underlines={[
          { line: 0, text: "Book", color: blue, from: beats[0].start, to: beats[1].start },
          { line: 6, text: "keyof Book", color: violet, from: beats[1].start },
        ]}
      />
      <CardFrame y={170} color={blue} name="Book" opacity={book} />
      {bookNames.map((n, i) => (
        <Slot key={n} index={i} y={170} opacity={book} />
      ))}
      <CardFrame y={420} color={violet} name="BookKey" opacity={key} />
      {bookNames.map((n, i) => (
        <NameChip key={n} index={i} cy={cy} opacity={fly} />
      ))}
      {[0, 1, 2].map((i) => (
        <Mono
          key={i}
          x={slotX(i) + 185}
          y={535}
          size={34}
          fill={violet}
          anchor="middle"
          opacity={bars}
        >
          |
        </Mono>
      ))}
      <g opacity={compare}>
        <rect
          x={1044}
          y={690}
          width={832}
          height={150}
          rx={24}
          fill="none"
          stroke={grey}
          strokeWidth={3}
        />
        <text
          x={1076}
          y={735}
          fontSize={30}
          fontWeight={700}
          fill={mute}
          dominantBaseline="central"
        >
          これまで
        </text>
        <Mono x={1260} y={735} fill={mute}>
          keyof typeof 値
        </Mono>
      </g>
      <g opacity={compare2}>
        <text
          x={1076}
          y={795}
          fontSize={30}
          fontWeight={700}
          fill={violet}
          dominantBaseline="central"
        >
          今回
        </text>
        <Mono x={1260} y={795} fill={violet}>
          keyof 型
        </Mono>
      </g>
    </Canvas>
  );
}
