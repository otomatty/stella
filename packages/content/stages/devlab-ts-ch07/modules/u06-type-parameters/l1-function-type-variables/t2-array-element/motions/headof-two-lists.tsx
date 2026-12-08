// 文と動きの対応 (左にコード、右に図)。コードは 26px。前の場面の books の行は、はじめから出ている。
// 0 「会員番号の一覧 ids も、同じ headOf に渡してみます。」8 行目を明るくし、ids に濃い灰色の下線。
//   図の 2 行目に「ids」の名前・札 (T と空の欄)・戻り値の欄 (紫の T と undefined) が出る。1 行目の books は Book (青) のまま。
// 1 「ids の要素は number なので、T は number になります。」7 行目を明るくし、number に濃い灰色の下線。
//   2 行目の札の欄が濃い灰色の number に替わる。
// 2 「戻り値の型も、number か undefined になります。」8 行目を明るくする。2 行目の戻り値の T が濃い灰色の number に替わる。
// 3 「本の一覧でも会員番号の一覧でも、替わるのは T だけです。」2 行目を明るくする。1 行目・2 行目の札をピンクの枠で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,330,976,312]、1 行 39px)
// 0: 1 行目: 「books」 [1060,255,130,40]、札 [1060,300,330,100]、戻り値の欄 [1480,300,400,100]。
//    2 行目: 「ids」 [1060,555,100,40]、札 [1060,600,330,100]、空の欄 [1200,617,170,66]、戻り値の欄 [1480,600,400,100]。
// 1: 2 行目の札の欄が number (濃い灰色) [1200,617,170,66]。
// 2: 2 行目の戻り値の T が number [1496,617,140,66]。
// 3: 札の枠 [1050,290,350,120]・[1050,590,350,120]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  appear,
  blue,
  darkGrey,
  Diagram,
  easeOut,
  HArrow,
  midGrey,
  SvgCard,
  SvgChip,
  SvgFrame,
  SvgText,
  unknownGrey,
  useBeatProgress,
  useSeconds,
  violet,
} from "./list-parts";

const lines = [
  "type Book = { id: number; title: string };",
  "function headOf<T>(items: readonly T[]): T | undefined {",
  "  return items[0];",
  "}",
  'const books: Book[] = [{ id: 1, title: "星の庭" }];',
  "const firstBook = headOf(books);",
  "const ids: number[] = [101, 102];",
  "const firstId = headOf(ids);",
];

function Row({
  y,
  name,
  nameColor,
  type,
  typeColor,
  typeWidth,
  tagFilled,
  outFilled,
  show,
}: {
  y: number;
  name: string;
  nameColor: string;
  type: string;
  typeColor: string;
  typeWidth: number;
  tagFilled: number;
  outFilled: number;
  show: number;
}) {
  return (
    <g opacity={show} transform={appear(1400, y + 50, show)}>
      <SvgText x={1060} y={y - 28} fontSize={34} color={nameColor} anchor="start">
        {name}
      </SvgText>
      <SvgCard x={1060} y={y} width={330} height={100} stroke={violet} />
      <SvgChip x={1076} y={y + 17} width={64} height={66} label="T" color={violet} fontSize={44} />
      <SvgText x={1170} y={y + 50} fontSize={44}>
        =
      </SvgText>
      <rect
        x={1200}
        y={y + 17}
        width={170}
        height={66}
        rx={16}
        fill="none"
        stroke={midGrey}
        strokeWidth={4}
        strokeDasharray="10 8"
        opacity={1 - tagFilled}
      />
      <SvgChip
        x={1200}
        y={y + 17}
        width={170}
        height={66}
        label={type}
        color={typeColor}
        fontSize={36}
        opacity={tagFilled}
      />
      <HArrow x1={1405} x2={1470} y={y + 50} draw={show} />
      <SvgCard x={1480} y={y} width={400} height={100} />
      <SvgChip
        x={1496}
        y={y + 17}
        width={typeWidth}
        height={66}
        label="T"
        color={violet}
        fontSize={36}
        opacity={1 - outFilled}
      />
      <SvgChip
        x={1496}
        y={y + 17}
        width={typeWidth}
        height={66}
        label={type}
        color={typeColor}
        fontSize={34}
        opacity={outFilled}
      />
      <SvgText x={1660} y={y + 50} fontSize={40}>
        |
      </SvgText>
      <SvgChip
        x={1682}
        y={y + 17}
        width={190}
        height={66}
        label="undefined"
        color={unknownGrey}
        fontSize={32}
      />
    </g>
  );
}

export default function HeadOfTwoLists({ beats }: MotionProps) {
  const time = useSeconds();
  const progress = useBeatProgress(beats, [2.6, 2.6, 2.4, 2.6]);
  const row2 = easeOut(progress(0, 0.2, 0.6));
  const tagFilled = easeOut(progress(1, 0.4, 0.4));
  const outFilled = easeOut(progress(2, 0.3, 0.4));
  const frames = easeOut(progress(3, 0.2, 0.4));

  return (
    <Diagram>
      <CodePane
        lines={lines}
        x={24}
        y={330}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [7] },
          { at: beats[1].start, lines: [6] },
          { at: beats[2].start, lines: [7] },
          { at: beats[3].start, lines: [1] },
        ]}
        underlines={[
          { line: 7, text: "ids", color: darkGrey, from: beats[0].start },
          { line: 6, text: "number", color: darkGrey, from: beats[1].start },
        ]}
      />
      <Row
        y={300}
        name="books"
        nameColor={blue}
        type="Book"
        typeColor={blue}
        typeWidth={140}
        tagFilled={1}
        outFilled={1}
        show={1}
      />
      <Row
        y={600}
        name="ids"
        nameColor={darkGrey}
        type="number"
        typeColor={darkGrey}
        typeWidth={140}
        tagFilled={tagFilled}
        outFilled={outFilled}
        show={row2}
      />
      <SvgFrame x={1050} y={290} width={350} height={120} opacity={frames} />
      <SvgFrame x={1050} y={590} width={350} height={120} opacity={frames} />
    </Diagram>
  );
}
