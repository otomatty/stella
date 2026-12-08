// 文と動きの対応 (左にコード、右に図)。how の札を引き継ぐ。Book の札は値 (7・月の庭・森・240) を持つ。
// 0 「呼ぶときは、項目の名前に pages を渡します。」10 行目を明るくし、"pages" に紫の下線。key の札で pages 以外の枠が薄くなる。
// 1 「pages の項目は、数値の 240 です。」8 行目を明るくし、pages: 240 に青の下線。Book の札の pages の枠がピンクで囲まれる。
// 2 「戻り値の型は、string か number のユニオン型です。」10 行目を明るくし、const pages にピンクの下線。札 戻り値 に、値 240 と型 string | number が出る。
// 3 「title を渡しても、戻り値の型は同じです。」10 行目を title に書き換える。key の札は title だけが濃く、Book の札の囲みは title へ移り、戻り値の値が「月の庭」に変わる。型は変わらない。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,180,976,396])
// 0: key の札 [1044,400,832,190]、pages の枠 [1666,460,190,110]。
// 1: 囲み [1660,194,202,122]。
// 2: 戻り値の札 [1044,660,832,190]、値の枠 [1060,720,388,110]、型の枠 [1468,720,388,110]。
// 3: 囲み [1054,194,202,122] (title)、値の枠が「月の庭」。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  CardFrame,
  Canvas,
  Mono,
  ReadCode,
  Slot,
  blue,
  cardY,
  fieldNames,
  ink,
  pink,
  slotX,
  useMotionTime,
  violet,
} from "./read-parts";

const lines = [
  "function readField(",
  "  book: Book,",
  "  key: keyof Book,",
  "): Book[keyof Book] {",
  "  return book[key];",
  "}",
  "const book: Book = {",
  '  id: 7, title: "月の庭", author: "森", pages: 240,',
  "};",
  'const pages = readField(book, "pages");',
];
const values = ["7", '"月の庭"', '"森"', "240"] as const;

function Wide({
  x,
  y,
  label,
  value,
  color,
  opacity,
}: {
  x: number;
  y: number;
  label: string;
  value: string;
  color: string;
  opacity: number;
}) {
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y + 60}
        width={388}
        height={110}
        rx={16}
        fill="#F4F4F7"
        stroke="#DDDDE2"
        strokeWidth={2}
      />
      <text
        x={x + 20}
        y={y + 94}
        fontSize={26}
        fontWeight={700}
        fill="#6B6B75"
        dominantBaseline="central"
      >
        {label}
      </text>
      <Mono x={x + 20} y={y + 140} size={36} fill={color}>
        {value}
      </Mono>
    </g>
  );
}

export default function ReadCheck({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.8, 0.8, 1.0, 1.0]);
  const pick = progress(0);
  const ring = progress(1);
  const result = progress(2);
  const move = progress(3, 0, 0.5);
  const swap = progress(3, 0.2, 0.6);
  // 0〜3: pages (3) から title (1) へ選びが移る
  const strength = (index: number) => {
    const on = index === 3 ? 1 - move : index === 1 ? move : 0;
    return 1 - pick * (1 - on) * 0.65;
  };
  const glow = (index: number) => {
    if (index === 3) return ring * (1 - move);
    if (index === 1) return ring * move;
    return 0;
  };
  return (
    <Canvas>
      <ReadCode
        time={time}
        lines={lines}
        lit={[
          { at: beats[0].start, lines: [9] },
          { at: beats[1].start, lines: [7] },
          { at: beats[2].start, lines: [9] },
        ]}
        underlines={[
          { line: 9, text: '"pages"', color: violet, from: beats[0].start, to: beats[1].start },
          { line: 7, text: "pages: 240", color: blue, from: beats[1].start, to: beats[2].start },
          { line: 9, text: "const pages", color: pink, from: beats[2].start, to: beats[3].start },
          { line: 9, text: '"title"', color: violet, from: beats[3].start },
        ]}
        swaps={[{ line: 9, to: 'const title = readField(book, "title");', at: beats[3].start }]}
      />
      <CardFrame y={cardY.book} color={blue} name="Book" />
      {fieldNames.map((name, index) => (
        <Slot
          key={name}
          index={index}
          y={cardY.book}
          name={name}
          value={values[index]}
          valueColor={blue}
          glow={glow(index)}
        />
      ))}
      <CardFrame y={cardY.key} color={violet} name="key" tail=": keyof Book" />
      {fieldNames.map((name, index) => (
        <Slot
          key={name}
          index={index}
          y={cardY.key}
          value={`"${name}"`}
          valueColor={violet}
          opacity={strength(index)}
        />
      ))}
      <CardFrame y={cardY.result} color={ink} name="戻り値" nameWidth={96} opacity={result} />
      <Wide
        x={slotX(0)}
        y={cardY.result}
        label="値"
        value="240"
        color={blue}
        opacity={result * (1 - swap)}
      />
      <Wide
        x={slotX(0)}
        y={cardY.result}
        label="値"
        value={'"月の庭"'}
        color={blue}
        opacity={swap}
      />
      <Wide
        x={1468}
        y={cardY.result}
        label="型"
        value="string | number"
        color={pink}
        opacity={result}
      />
    </Canvas>
  );
}
