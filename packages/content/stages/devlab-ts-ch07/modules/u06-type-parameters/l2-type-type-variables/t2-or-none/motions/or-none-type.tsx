// 文と動きの対応 (左にコード、右に図)
// 0 「コードでは、「ある型か null」に OrNone と名前を付けます。」1 行目を明るくする。図に札 (OrNone と null、T の空の欄 2 つ)。
// 1 「名前の後ろの T が、型変数です。」1 行目の T 2 つに紫の下線。図の空の欄 2 つが紫の T に替わる。
// 2 「ページ数なら、型引数に number を渡します。」2 行目を明るくし、number に青の下線。
//   図の 2 枚目の札に OrNone と青の number が出て、右へ矢印と空の欄が出る。
// 3 「すると、number か null の型になります。」空の欄が青の number と灰色の null に替わり、ピンクの枠で囲む。
// 4 「副題には、string を渡します。」3 行目を明るくし、string に青の下線。2 枚目の札は薄くなり、
//   3 枚目の札に OrNone と青の string が出て、右へ矢印と空の欄が出る。
// 5 「string か null の型になります。」空の欄が青の string と灰色の null に替わり、ピンクの枠で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,400,976,135]、1 行 45px)
// 0: 1 枚目の札 [1030,230,860,120]。OrNone [1070,270,150,40]、T の空の欄 [1250,258,64,64]・[1430,258,64,64]、null の欄 [1510,258,180,64]。
// 1: 0 の空の欄が紫の T に替わる。
// 2: 2 枚目の札 [1030,440,860,120]。OrNone [1070,480,150,40]、number [1250,468,150,64]、矢印 [1450,490,80,40]、空の欄 [1545,468,150,64]・[1705,468,150,64]。
// 3: 2 に number [1545,468,150,64]・null [1705,468,150,64]、枠 [1535,455,330,90]。
// 4: 3 枚目の札 [1030,650,860,120]。string [1250,678,150,64]、空の欄 [1545,678,150,64]・[1705,678,150,64]。2 枚目は不透明度 0.3。
// 5: 4 に string [1545,678,150,64]・null [1705,678,150,64]、枠 [1535,665,330,90]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  appear,
  blue,
  Diagram,
  EmptySlot,
  easeOut,
  Frame,
  HArrow,
  midGrey,
  MonoText,
  nullGrey,
  SvgChip,
  useBeatProgress,
  useSeconds,
  violet,
} from "./or-none-parts";

const typeLines = [
  "type OrNone<T> = T | null;",
  "const pages: OrNone<number> = null;",
  'const subtitle: OrNone<string> = "上巻";',
];

function Card({ y, opacity }: { y: number; opacity: number }) {
  return (
    <g opacity={opacity} transform={appear(1455, y + 60, opacity)}>
      <rect
        x={1030}
        y={y}
        width={860}
        height={120}
        rx={24}
        fill="#fff"
        stroke={midGrey}
        strokeWidth={6}
      />
    </g>
  );
}

/** 2 枚目・3 枚目の札: OrNone<型> → 型 | null。 */
function UseRow({
  y,
  type,
  left,
  arrow,
  slot,
  filled,
  frame,
  opacity,
}: {
  y: number;
  type: string;
  left: number;
  arrow: number;
  slot: number;
  filled: number;
  frame: number;
  opacity: number;
}) {
  const mid = y + 60;
  return (
    <g opacity={opacity}>
      <Card y={y} opacity={left} />
      <g opacity={left}>
        <MonoText x={1070} y={mid} text="OrNone" />
        <MonoText x={1214} y={mid} text="<" />
        <SvgChip x={1250} y={mid - 32} width={150} label={type} color={blue} fontSize={36} />
        <MonoText x={1412} y={mid} text=">" />
      </g>
      <HArrow x1={1450} x2={1530} y={mid} draw={arrow} />
      <g opacity={slot * (1 - filled)}>
        <EmptySlot x={1545} y={mid - 32} width={150} />
        <EmptySlot x={1705} y={mid - 32} width={150} />
      </g>
      <SvgChip
        x={1545}
        y={mid - 32}
        width={150}
        label={type}
        color={blue}
        fontSize={36}
        opacity={filled}
      />
      <SvgChip
        x={1705}
        y={mid - 32}
        width={150}
        label="| null"
        color={nullGrey}
        fontSize={36}
        opacity={filled}
      />
      <Frame x={1535} y={mid - 45} width={330} height={90} opacity={frame} />
    </g>
  );
}

export default function OrNoneType({ beats }: MotionProps) {
  const time = useSeconds();
  const progress = useBeatProgress(beats, [2.6, 1.8, 2.4, 2.0, 2.0, 2.0]);
  const card = easeOut(progress(0, 0.2, 0.4));
  const filledT = easeOut(progress(1, 0.3, 0.4));
  const leftB = easeOut(progress(2, 0.3, 0.4));
  const arrowB = easeOut(progress(2, 0.8, 0.5));
  const slotB = easeOut(progress(2, 1.0, 0.3));
  const filledB = easeOut(progress(3, 0.2, 0.4));
  const frameB = easeOut(progress(3, 0.6, 0.3)) * (1 - easeOut(progress(4, 0, 0.2)));
  const dimB = 1 - 0.7 * easeOut(progress(4, 0, 0.4));
  const leftC = easeOut(progress(4, 0.3, 0.4));
  const arrowC = easeOut(progress(4, 0.8, 0.5));
  const slotC = easeOut(progress(4, 1.0, 0.3));
  const filledC = easeOut(progress(5, 0.2, 0.4));
  const frameC = easeOut(progress(5, 0.6, 0.3));

  return (
    <Diagram>
      <CodePane
        lines={typeLines}
        x={24}
        y={400}
        width={976}
        fontSize={30}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[2].start, lines: [1] },
          { at: beats[4].start, lines: [2] },
        ]}
        underlines={[
          { line: 0, text: "T", nth: 1, color: violet, from: beats[1].start },
          { line: 0, text: "T", nth: 2, color: violet, from: beats[1].start },
          { line: 1, text: "number", color: blue, from: beats[2].start },
          { line: 2, text: "string", color: blue, from: beats[4].start },
        ]}
      />
      <Card y={230} opacity={card} />
      <g opacity={card}>
        <MonoText x={1070} y={290} text="OrNone" />
        <MonoText x={1214} y={290} text="<" />
        <MonoText x={1326} y={290} text=">" />
        <MonoText x={1380} y={290} text="=" />
        <SvgChip x={1510} y={258} width={180} label="| null" color={nullGrey} />
      </g>
      <g opacity={card * (1 - filledT)}>
        <EmptySlot x={1250} y={258} width={64} />
        <EmptySlot x={1430} y={258} width={64} />
      </g>
      <g opacity={filledT}>
        <SvgChip x={1250} y={258} width={64} label="T" color={violet} />
        <SvgChip x={1430} y={258} width={64} label="T" color={violet} />
      </g>
      <UseRow
        y={440}
        type="number"
        left={leftB}
        arrow={arrowB}
        slot={slotB}
        filled={filledB}
        frame={frameB}
        opacity={dimB}
      />
      <UseRow
        y={650}
        type="string"
        left={leftC}
        arrow={arrowC}
        slot={slotC}
        filled={filledC}
        frame={frameC}
        opacity={1}
      />
    </Diagram>
  );
}
