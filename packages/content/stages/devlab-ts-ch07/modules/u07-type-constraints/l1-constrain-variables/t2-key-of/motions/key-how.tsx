// 文と動きの対応 (左にコード、右に図)。動画の文は 7 つ。
// 0 「コードでは、本の型は Book です。」1〜3 行目を明るくし、Book に青の下線。青の札 Book (id・title・author・pages と型) を出す。
// 1 「受け取る本 item の型は、型変数 T にします。」5 行目を明るくし、T に紫の下線。札の題が Book から T に替わり、枠が紫になる。
// 2 「Book の本を渡すと、T は Book になります。」5 行目のまま。T の題に「= Book」(Book は青) が付く。
// 3 「項目名 key の型は、型変数 K にします。」6 行目を明るくし、K に紫の下線。紫の札 K を出す。
// 4 「K は、T の項目名のどれかに限ります。」4 行目を明るくし、K extends keyof T に紫の下線。K の札に「: keyof T」と四つの項目名が出て、紫の矢印が 4 本 T の札へ伸びる。
// 5 「前に見た keyof Book を、keyof T に置き換えます。」4 行目のまま。keyof T にピンクの下線。K の札の下に、ピンクの文字「keyof Book を keyof T に置き換える」が出る。
// 6 「戻り値の型は、T の角かっこに K を入れて書きます。」7 行目を明るくし、T[K] にピンクの下線。戻り値の札 (題 : T[K]) が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,180,976,396])
// 0: Book の札 [1044,140,832,190]。
// 1: T の札 [1044,140,832,190] (枠が紫)。
// 2: T の題の「= Book」 [1104,156,200,40]。
// 3: K の札 [1044,400,832,190]。
// 4: K の札に枠 4 つ [1060,460,190,110] ほか、矢印 [1143,336,24,60] ほか。
// 5: 文字 [1044,606,832,40]。
// 6: 戻り値の札 [1044,660,832,190]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  CardBox,
  Canvas,
  KeyCode,
  Mono,
  Slot,
  UpArrow,
  blue,
  cardY,
  fieldNames,
  fieldTypes,
  ink,
  pink,
  useMotionTime,
  violet,
} from "./key-parts";

const lines = [
  "type Book = {",
  "  id: number; title: string; author: string; pages: number;",
  "};",
  "function fieldOf<T, K extends keyof T>(",
  "  item: T,",
  "  key: K,",
  "): T[K] {",
  "  return item[key];",
  "}",
];

export default function KeyHow({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.8, 0.8, 0.9, 0.8, 0.9, 0.9, 0.9]);
  const book = progress(0);
  const asT = progress(1);
  const bound = progress(2);
  const key = progress(3);
  const names = progress(4, 0, 0.35);
  const arrows = progress(4, 0.2, 0.6);
  const caption = progress(5);
  const result = progress(6);
  return (
    <Canvas>
      <KeyCode
        time={time}
        lines={lines}
        lit={[
          { at: beats[0].start, lines: [0, 1, 2] },
          { at: beats[1].start, lines: [4] },
          { at: beats[3].start, lines: [5] },
          { at: beats[4].start, lines: [3] },
          { at: beats[6].start, lines: [6] },
        ]}
        underlines={[
          { line: 0, text: "Book", color: blue, from: beats[0].start, to: beats[1].start },
          { line: 4, text: "T", color: violet, from: beats[1].start, to: beats[3].start },
          { line: 5, text: "K", color: violet, from: beats[3].start, to: beats[4].start },
          {
            line: 3,
            text: "K extends keyof T",
            color: violet,
            from: beats[4].start,
            to: beats[5].start,
          },
          { line: 3, text: "keyof T", color: pink, from: beats[5].start, to: beats[6].start },
          { line: 6, text: "T[K]", color: pink, from: beats[6].start },
        ]}
      />
      <CardBox y={cardY.item} color={blue} opacity={book * (1 - asT)} />
      <CardBox y={cardY.item} color={violet} opacity={book * asT} />
      <Mono x={1068} y={cardY.item + 32} fill={blue} opacity={book * (1 - asT)}>
        Book
      </Mono>
      <Mono x={1068} y={cardY.item + 32} fill={violet} opacity={asT}>
        T
      </Mono>
      <Mono x={1104} y={cardY.item + 32} fill={ink} opacity={bound}>
        =
      </Mono>
      <Mono x={1140} y={cardY.item + 32} fill={blue} opacity={bound}>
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
          opacity={book}
        />
      ))}
      <CardBox y={cardY.key} color={violet} opacity={key} />
      <Mono x={1068} y={cardY.key + 32} fill={violet} opacity={key}>
        K
      </Mono>
      <Mono x={1086} y={cardY.key + 32} fill={ink} opacity={names}>
        : keyof T
      </Mono>
      {fieldNames.map((name, index) => (
        <Slot
          key={name}
          index={index}
          y={cardY.key}
          value={`"${name}"`}
          valueColor={violet}
          opacity={names}
        />
      ))}
      {fieldNames.map((name, index) => (
        <UpArrow
          key={name}
          index={index}
          fromY={cardY.key - 6}
          toY={cardY.item + 190 + 8}
          color={violet}
          opacity={arrows}
        />
      ))}
      <text
        x={1460}
        y={cardY.key + 190 + 36}
        fontSize={32}
        fontWeight={700}
        fill={pink}
        textAnchor="middle"
        dominantBaseline="central"
        opacity={caption}
      >
        keyof Book を keyof T に置き換える
      </text>
      <CardBox y={cardY.result} color={ink} opacity={result} />
      <Mono x={1068} y={cardY.result + 32} fill={ink} opacity={result}>
        戻り値
      </Mono>
      <Mono x={1068 + 96} y={cardY.result + 32} fill={ink} opacity={result}>
        : T[K]
      </Mono>
      <text
        x={1460}
        y={cardY.result + 115}
        fontSize={36}
        fontWeight={700}
        fill="#6B6B75"
        textAnchor="middle"
        dominantBaseline="central"
        opacity={result}
      >
        K で選んだ項目の型
      </text>
    </Canvas>
  );
}
