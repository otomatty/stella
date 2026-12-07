// 文と動きの対応 (左にコード、右に図)。how の札を引き継ぐ。T の札は Book の項目と型を持つ。
// 0 「呼ぶときは、項目名に pages を渡します。」5 行目を明るくし、"pages" に紫の下線。K の札で pages 以外の枠が薄くなり、題が「K = "pages"」になる。
// 1 「pages は、Book の項目名のどれかです。」3 行目を明るくし、pages: 240 に青の下線。紫の矢印が K の pages の枠から T の札の pages の枠へ伸び、その枠がピンクで囲まれる。
// 2 「戻り値の型 T[K] は、Book の pages の型です。」1 行目を明るくし、T[K] にピンクの下線。戻り値の札 (題 : T[K]) が出て、型の枠 number がピンクで囲まれる。
// 3 「pages の型は number なので、240 を数値として受け取れます。」7 行目を明るくし、pages にピンクの下線。値の枠 240 が出る。
// 4 「isbn は keyof T のどれでもないので、K に入りません。」7 行目を isbn に書き換え、"isbn" に紫の下線。K の札が薄くなり、右上に灰色の「"isbn"」の札 (ピンクの✕) が出る。戻り値の札が薄くなる。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,180,976,396])
// 0: K の札 [1044,400,832,190]、pages の枠 [1666,460,190,110]。
// 1: 矢印 [1749,336,24,60]、囲み [1660,194,202,122] (T の札の pages)。
// 2: 戻り値の札 [1044,660,832,190]、型の枠 [1468,720,388,110]、囲み [1464,716,396,118]。
// 3: 値の枠 [1060,720,388,110]。
// 4: 札 [1560,408,300,56]、K の札と戻り値の札が薄くなる。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  CardBox,
  Canvas,
  KeyCode,
  Mono,
  Slot,
  UpArrow,
  Wide,
  blue,
  cardY,
  fieldNames,
  fieldTypes,
  ink,
  pink,
  slotX,
  useMotionTime,
  violet,
} from "./key-parts";

const lines = [
  "// fieldOf<T, K extends keyof T>(item: T, key: K): T[K]",
  "const book: Book = {",
  '  id: 7, title: "月の庭", author: "森", pages: 240,',
  "};",
  'const pages = fieldOf(book, "pages");',
  "console.log(pages); // => 240",
];
const grey = "#6B6B75";

export default function KeyCall({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.8, 0.9, 1.0, 1.2, 1.2]);
  const pick = progress(0);
  const arrow = progress(1, 0, 0.5);
  const ring = progress(1);
  const result = progress(2);
  const typeRing = progress(2, 0.2, 0.6) * (1 - progress(3, 0, 0.3));
  const value = progress(3);
  const bad = progress(4);
  // 0〜3: 札の枠。pages (3) だけが濃く残る。isbn の文で全体が薄くなる。
  const strength = (index: number) => (1 - pick * (index === 3 ? 0 : 0.65)) * (1 - bad * 0.7);
  return (
    <Canvas>
      <KeyCode
        time={time}
        lines={lines}
        lit={[
          { at: beats[0].start, lines: [4] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [0] },
          { at: beats[3].start, lines: [5] },
          { at: beats[4].start, lines: [5] },
        ]}
        underlines={[
          { line: 4, text: '"pages"', color: violet, from: beats[0].start, to: beats[1].start },
          { line: 2, text: "pages: 240", color: blue, from: beats[1].start, to: beats[2].start },
          { line: 0, text: "T[K]", color: pink, from: beats[2].start, to: beats[3].start },
          { line: 5, text: "pages", color: pink, from: beats[3].start, to: beats[4].start },
          { line: 5, text: '"isbn"', color: violet, from: beats[4].start },
        ]}
        swaps={[{ line: 5, to: 'const isbn = fieldOf(book, "isbn");', at: beats[4].start }]}
      />
      <CardBox y={cardY.item} color={violet} />
      <Mono x={1068} y={cardY.item + 32} fill={violet}>
        T
      </Mono>
      <Mono x={1104} y={cardY.item + 32} fill={ink}>
        =
      </Mono>
      <Mono x={1140} y={cardY.item + 32} fill={blue}>
        Book
      </Mono>
      {fieldNames.map((name, index) => (
        <Slot
          key={name}
          index={index}
          y={cardY.item}
          name={name}
          value={fieldTypes[index]}
          valueColor={blue}
          glow={index === 3 ? ring * (1 - progress(2, 0, 0.3)) : 0}
        />
      ))}
      <CardBox y={cardY.key} color={violet} opacity={1 - bad * 0.7} />
      <Mono x={1068} y={cardY.key + 32} fill={violet} opacity={1 - bad * 0.7}>
        K
      </Mono>
      <Mono x={1086} y={cardY.key + 32} fill={ink} opacity={(1 - pick) * (1 - bad * 0.7)}>
        : keyof T
      </Mono>
      <Mono x={1104} y={cardY.key + 32} fill={ink} opacity={pick * (1 - bad * 0.7)}>
        = "pages"
      </Mono>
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
      <UpArrow
        index={3}
        fromY={cardY.key - 6}
        toY={cardY.item + 190 + 8}
        color={violet}
        opacity={arrow * (1 - bad)}
      />
      <g opacity={bad}>
        <rect
          x={1560}
          y={cardY.key + 8}
          width={300}
          height={56}
          rx={14}
          fill="#F4F4F7"
          stroke="#B8B8C2"
          strokeWidth={3}
          strokeDasharray="10 8"
        />
        <Mono x={1580} y={cardY.key + 36} size={28} fill={grey}>
          "isbn"
        </Mono>
        <g stroke={pink} strokeWidth={6} strokeLinecap="round">
          <line x1={1800} y1={cardY.key + 24} x2={1832} y2={cardY.key + 48} />
          <line x1={1832} y1={cardY.key + 24} x2={1800} y2={cardY.key + 48} />
        </g>
      </g>
      <g opacity={1 - bad * 0.75}>
        <CardBox y={cardY.result} color={ink} opacity={result} />
        <Mono x={1068} y={cardY.result + 32} fill={ink} opacity={result}>
          戻り値
        </Mono>
        <Mono x={1068 + 96} y={cardY.result + 32} fill={ink} opacity={result}>
          : T[K]
        </Mono>
        <Wide x={slotX(0)} y={cardY.result} label="値" value="240" color={blue} opacity={value} />
        <Wide
          x={1468}
          y={cardY.result}
          label="型"
          value="number"
          color={blue}
          opacity={result}
          glow={typeRing}
        />
      </g>
    </Canvas>
  );
}
