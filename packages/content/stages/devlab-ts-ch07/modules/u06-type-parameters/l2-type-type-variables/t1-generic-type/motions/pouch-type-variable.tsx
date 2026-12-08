// 文と動きの対応 (左にコード、右に図)。用語の文は無いので、すべての文が beats に入る。
// 0 「コードでは、預かり箱は型 Pouch です。」2 行目を明るくする。図に箱の札「Pouch」の箱 (上) が出る。
// 1 「名前のあとの山かっこに、型変数 T を書きます。」2 行目の最初の T に紫の下線。箱の札に「<」と紫の T の欄と「>」が出る。
// 2 「contents の型にも、同じ T を書きます。」2 行目の 2 つ目の T に紫の下線。「contents:」の行に紫の T の欄が出る。
// 3 「本を入れる箱は、山かっこに Book を書きます。」4 行目を明るくし、Book に青の下線。
//   箱の札の T が青の Book に替わり、続けて「contents:」の T も青の Book に替わる。箱の上に「bookPouch」が出る。
// 4 「貸出日数を入れる箱は、number を書きます。」5 行目を明るくし、number に灰色の下線。
//   下に同じ形の箱が出て、札と「contents:」が灰色の number になる。箱の上に「daysPouch」が出る。
// 5 「bookPouch の contents から、Book を読めます。」6 行目を明るくする。上の箱の「contents:」の欄をピンクの枠で囲み、
//   右へ矢印が伸びて「found」の欄が出る。
// 6 「daysPouch の contents から、number を読めます。」7 行目を明るくする。下の箱の「contents:」の欄をピンクの枠で囲み、
//   右へ矢印が伸びて「count」の欄が出る。
// 7 「箱の形は同じで、山かっこの型だけが替わります。」4・5 行目を明るくする。2 つの箱の札の欄をピンクの枠で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,282,976,371]、1 行 45px)
// 0: 上の箱 [1060,170,780,280]、「Pouch」 [1090,215,150,60]。「contents:」 [1090,340,220,50]、空の欄 [1322,338,170,64]。
// 1: 0 に「<」 [1234,215,30,60]、T の欄 [1273,213,170,64]、「>」 [1453,215,30,60]。
// 2: 1 に「contents:」の行の T の欄 [1322,338,170,64]。
// 3: T の欄が Book (青) に替わる。「bookPouch」 [1066,120,300,40]。
// 4: 下の箱 [1060,540,780,280]、札と「contents:」の欄が number (灰)。「daysPouch」 [1066,490,300,40]。
// 5: 上の箱の「contents:」の欄の枠 [1314,330,186,80]、矢印 [1506,370,92,40]、「found」の欄 [1620,338,190,64]。
// 6: 下の箱に同じ。枠 [1314,700,186,80]、矢印 [1506,740,92,40]、「count」の欄 [1620,708,190,64]。
// 7: 上下の箱の札の欄の枠 [1267,207,182,76]・[1267,577,182,76]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  appear,
  blue,
  Diagram,
  darkGrey,
  easeOut,
  HArrow,
  ink,
  midGrey,
  mono,
  monoStyle,
  pink,
  SvgChip,
  useBeatProgress,
  useSeconds,
  violet,
} from "./pouch-parts";

// 灰色の下線は、暗いコードの枠で見えるように明るい灰色にする (札の灰色 #3A3A44 と同じ系統)。
const underlineGrey = "#A8A8B4";

const lines = [
  "type Book = { id: number; title: string };",
  "type Pouch<T> = { contents: T };",
  'const book: Book = { id: 1, title: "星の庭" };',
  "const bookPouch: Pouch<Book> = { contents: book };",
  "const daysPouch: Pouch<number> = { contents: 14 };",
  "const found: Book = bookPouch.contents;",
  "const count: number = daysPouch.contents;",
];

function Frame({
  x,
  y,
  width,
  height,
  opacity,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  opacity: number;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      rx={18}
      fill="none"
      stroke={pink}
      strokeWidth={5}
      opacity={opacity}
    />
  );
}

function text(
  x: number,
  y: number,
  label: string,
  size: number,
  opacity = 1,
  anchor: "start" | "middle" = "start",
) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      dominantBaseline="central"
      fontFamily={mono}
      fontWeight={700}
      fontSize={size}
      opacity={opacity}
      style={monoStyle}
    >
      {label}
    </text>
  );
}

type CardState = {
  show: number;
  brackets: number;
  headT: number;
  contentsT: number;
  headType: number;
  contentsType: number;
  label: string;
  typeColor: string;
  name: string;
  nameShow: number;
  tile: string;
  tileShow: number;
  arrow: number;
};

/** 預かり箱の図。札 (Pouch<…>) と「contents:」の行を持つ。 */
function Card({ x, y, state }: { x: number; y: number; state: CardState }) {
  const s = state;
  return (
    <g>
      <g opacity={s.show} transform={appear(x + 390, y + 140, s.show)}>
        <rect
          x={x}
          y={y}
          width={780}
          height={280}
          rx={28}
          fill="#F1F1F4"
          stroke={midGrey}
          strokeWidth={6}
        />
        {text(x + 30, y + 75, "Pouch", 48)}
        {text(x + 30, y + 200, "contents:", 40)}
        <rect
          x={x + 262}
          y={y + 168}
          width={170}
          height={64}
          rx={16}
          fill="none"
          stroke={midGrey}
          strokeWidth={4}
          strokeDasharray="10 8"
          opacity={1 - Math.max(s.contentsT, s.contentsType)}
        />
      </g>
      <g opacity={s.brackets}>
        {text(x + 174, y + 75, "<", 48)}
        {text(x + 393, y + 75, ">", 48)}
        <rect
          x={x + 213}
          y={y + 43}
          width={170}
          height={64}
          rx={16}
          fill="none"
          stroke={midGrey}
          strokeWidth={4}
          strokeDasharray="10 8"
          opacity={1 - Math.max(s.headT, s.headType)}
        />
      </g>
      <SvgChip
        x={x + 213}
        y={y + 43}
        width={170}
        label="T"
        color={violet}
        opacity={s.headT * (1 - s.headType)}
      />
      <SvgChip
        x={x + 262}
        y={y + 168}
        width={170}
        label="T"
        color={violet}
        opacity={s.contentsT * (1 - s.contentsType)}
      />
      <SvgChip
        x={x + 213}
        y={y + 43}
        width={170}
        label={s.label}
        color={s.typeColor}
        opacity={s.headType}
      />
      <SvgChip
        x={x + 262}
        y={y + 168}
        width={170}
        label={s.label}
        color={s.typeColor}
        opacity={s.contentsType}
      />
      {text(x + 6, y - 34, s.name, 36, s.nameShow)}
      <HArrow x1={x + 446} x2={x + 548} y={y + 200} draw={s.arrow} />
      <g opacity={s.tileShow}>
        <rect
          x={x + 560}
          y={y + 168}
          width={190}
          height={64}
          rx={16}
          fill="#fff"
          stroke={ink}
          strokeWidth={4}
        />
        {text(x + 655, y + 200, s.tile, 36, 1, "middle")}
      </g>
    </g>
  );
}

export default function PouchTypeVariable({ beats }: MotionProps) {
  const time = useSeconds();
  const progress = useBeatProgress(beats, [2.6, 3.0, 2.8, 3.2, 3.0, 3.4, 3.4, 3.4]);
  const topY = 170;
  const bottomY = 540;

  const top: CardState = {
    show: easeOut(progress(0, 0.2, 0.4)),
    brackets: easeOut(progress(1, 0.3, 0.4)),
    headT: easeOut(progress(1, 0.5, 0.3)),
    contentsT: easeOut(progress(2, 0.4, 0.4)),
    headType: easeOut(progress(3, 0.3, 0.3)),
    contentsType: easeOut(progress(3, 0.9, 0.3)),
    label: "Book",
    typeColor: blue,
    name: "bookPouch",
    nameShow: easeOut(progress(3, 0.4, 0.4)),
    tile: "found",
    tileShow: easeOut(progress(5, 0.3, 0.3)),
    arrow: progress(5, 0.3, 0.5),
  };
  const bottom: CardState = {
    show: easeOut(progress(4, 0.2, 0.4)),
    brackets: easeOut(progress(4, 0.2, 0.4)),
    headT: 0,
    contentsT: 0,
    headType: easeOut(progress(4, 0.6, 0.3)),
    contentsType: easeOut(progress(4, 1.0, 0.3)),
    label: "number",
    typeColor: darkGrey,
    name: "daysPouch",
    nameShow: easeOut(progress(4, 0.4, 0.4)),
    tile: "count",
    tileShow: easeOut(progress(6, 0.3, 0.3)),
    arrow: progress(6, 0.3, 0.5),
  };

  const frameTop = easeOut(progress(5, 0, 0.3)) * (1 - easeOut(progress(6, 0, 0.2)));
  const frameBottom = easeOut(progress(6, 0, 0.3)) * (1 - easeOut(progress(7, 0, 0.2)));
  const frameHeads = easeOut(progress(7, 0, 0.3));

  const lit = [
    { at: beats[0].start, lines: [1] },
    { at: beats[3].start, lines: [3] },
    { at: beats[4].start, lines: [4] },
    { at: beats[5].start, lines: [5] },
    { at: beats[6].start, lines: [6] },
    { at: beats[7].start, lines: [3, 4] },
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
          { line: 1, text: "T", nth: 1, color: violet, from: beats[1].start },
          { line: 1, text: "T", nth: 2, color: violet, from: beats[2].start },
          { line: 3, text: "Book", color: blue, from: beats[3].start },
          { line: 4, text: "number", color: underlineGrey, from: beats[4].start },
          { line: 5, text: "Book", color: blue, from: beats[5].start },
          { line: 6, text: "number", color: underlineGrey, from: beats[6].start },
        ]}
      />
      <Card x={1060} y={topY} state={top} />
      <Card x={1060} y={bottomY} state={bottom} />
      <Frame x={1314} y={topY + 160} width={186} height={80} opacity={frameTop} />
      <Frame x={1314} y={bottomY + 160} width={186} height={80} opacity={frameBottom} />
      <Frame x={1267} y={topY + 37} width={182} height={76} opacity={frameHeads} />
      <Frame x={1267} y={bottomY + 37} width={182} height={76} opacity={frameHeads} />
    </Diagram>
  );
}
