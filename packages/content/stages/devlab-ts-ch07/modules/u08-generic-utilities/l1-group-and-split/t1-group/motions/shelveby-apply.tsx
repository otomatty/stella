// 文と動きの対応 (左にコード、右に図)。用語の文は無いので、すべての文が beats に入る。
// 0 「本の一覧を渡すと、T は Book になります。」7 行目を明るくし、books に青の下線。
//   図の紫の T の欄が、青の Book の欄に替わる。
// 1 「見出しには、本のジャンルを使います。」7 行目の b.genre に灰色の下線。図に灰色の見出し「picture」「novel」が出る。
// 2 「戻り値は、見出しごとに Book の配列を持つ Record です。」8 行目 (コメント) を明るくする。
//   図に「racks:」の行と、灰色の string・青の Book[] が出る。
// 3 「picture の段には、2 冊の本が入ります。」3・5 行目を明るくし、picture に灰色の下線。
//   見出し「picture」の右に青の「星の庭」「雲のパン」が出て、行をピンクの枠で囲む。
// 4 「novel の段には、1 冊の本が入ります。」4 行目を明るくし、novel に灰色の下線。
//   見出し「novel」の右に青の「月の道」が出て、行をピンクの枠で囲む (picture の枠は消える)。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,282,976,416]、1 行 45px)
// 0: T の欄 → Book の欄 [1060,170,190,64]、注「要素の型」 [1280,185,150,36]。
// 1: 0 に見出し [1060,430,200,64]・[1060,560,200,64]。
// 2: 1 に「racks:」 [1060,320,150,50]、string の欄 [1240,313,170,64]、Book[] の欄 [1440,313,190,64]。
// 3: 2 に本の欄 [1290,430,190,64]・[1500,430,190,64]、枠 [1046,418,660,88]。
// 4: 3 に本の欄 [1290,560,190,64]、枠 [1046,548,470,88] (picture の枠は消える)。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  darkGrey,
  Diagram,
  easeOut,
  Frame,
  Label,
  SvgChip,
  useBeatProgress,
  useSeconds,
  violet,
} from "./shelf-parts";

const underlineGrey = "#A8A8B4";

const lines = [
  "type Book = { title: string; genre: string };",
  "const books: Book[] = [",
  '  { title: "星の庭", genre: "picture" },',
  '  { title: "月の道", genre: "novel" },',
  '  { title: "雲のパン", genre: "picture" },',
  "];",
  "const racks = shelveBy(books, (b) => b.genre);",
  "// racks: Record<string, Book[]>",
];

export default function ShelveByApply({ beats }: MotionProps) {
  const time = useSeconds();
  const progress = useBeatProgress(beats, [3.0, 2.6, 3.4, 3.0, 2.6]);
  const x = 1060;
  const bookIn = easeOut(progress(0, 0.6, 0.4));
  const note = easeOut(progress(0, 1.0, 0.4));
  const heads = easeOut(progress(1, 0.5, 0.4));
  const row = easeOut(progress(2, 0.4, 0.4));
  const outChips = easeOut(progress(2, 0.9, 0.4));
  const picture = easeOut(progress(3, 0.6, 0.4));
  const pictureFrame = easeOut(progress(3, 1.0, 0.3)) * (1 - easeOut(progress(4, 0, 0.2)));
  const novel = easeOut(progress(4, 0.6, 0.4));
  const novelFrame = easeOut(progress(4, 1.0, 0.3));

  const lit = [
    { at: beats[0].start, lines: [6] },
    { at: beats[2].start, lines: [7] },
    { at: beats[3].start, lines: [2, 4] },
    { at: beats[4].start, lines: [3] },
  ];

  return (
    <Diagram>
      <CodePane
        lines={lines}
        x={24}
        y={282}
        width={976}
        fontSize={30}
        time={time}
        lit={lit}
        underlines={[
          { line: 6, text: "books", color: blue, from: beats[0].start },
          { line: 6, text: "b.genre", color: underlineGrey, from: beats[1].start },
          { line: 2, text: "picture", color: underlineGrey, from: beats[3].start },
          { line: 4, text: "picture", color: underlineGrey, from: beats[3].start },
          { line: 3, text: "novel", color: underlineGrey, from: beats[4].start },
        ]}
      />
      <SvgChip x={x} y={170} width={190} label="T" color={violet} opacity={1 - bookIn} />
      <SvgChip x={x} y={170} width={190} label="Book" color={blue} opacity={bookIn} />
      <Label x={x + 220} y={203} size={32} jp opacity={note} fill={darkGrey}>
        要素の型
      </Label>
      <g opacity={row}>
        <Label x={x} y={345} size={40}>
          racks:
        </Label>
      </g>
      <SvgChip x={x + 180} y={313} width={170} label="string" color={darkGrey} opacity={outChips} />
      <SvgChip x={x + 380} y={313} width={190} label="Book[]" color={blue} opacity={outChips} />
      <SvgChip x={x} y={430} width={200} label="picture" color={darkGrey} opacity={heads} />
      <SvgChip x={x} y={560} width={200} label="novel" color={darkGrey} opacity={heads} />
      <SvgChip x={x + 230} y={430} width={190} label="星の庭" color={blue} opacity={picture} jp />
      <SvgChip x={x + 440} y={430} width={190} label="雲のパン" color={blue} opacity={picture} jp />
      <SvgChip x={x + 230} y={560} width={190} label="月の道" color={blue} opacity={novel} jp />
      <Frame x={x - 14} y={418} width={660} height={88} opacity={pictureFrame} />
      <Frame x={x - 14} y={548} width={470} height={88} opacity={novelFrame} />
    </Diagram>
  );
}
