// 文と動きの対応 (左にコード、右に図)。
// 0 「町の図書室では、閉館時刻を closingHour で返します。」2 行目の closingHour に青の下線。図の上の段に青の札 DeskHours とメソッドの札 closingHour() が出る。
// 1 「通常の閉館時刻は 17 時です。」3 行目の 17 に青の下線。上の段の戻り値のマスに 17。
// 2 「週末の開館時間は WeekendHours で扱います。」6 行目の WeekendHours に紫の下線。下の段の紫の札 WeekendHours が出る。
// 3 「週末用に closingHour を上書きします。」7 行目の override closingHour に紫の下線。下の段のメソッドの札 closingHour() が出る。
// 4 「super に続けて、呼びたいメソッドを書きます。」8 行目の super.closingHour() にピンクの下線。下の段から上の段へピンクの矢印と呼び出しの文字が出て、17 が矢印に沿って戻る。
// 5 「親から受け取った時刻に 1 を足します。」8 行目の + 1 にピンクの下線 (矢印は灰色に戻る)。下の段の戻り値のマスに「17 + 1 = 18」。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,446]、1 行 39px)
// 0: 札 DeskHours [1030,230,260,60]、メソッドの札 [1030,310,780,110] (文字 closingHour() [1056,340,380,50])。
// 1: 0 に 戻り値のマス [1480,327,300,76] (17)。
// 2: 1 に 札 WeekendHours [1030,560,330,60]。
// 3: 2 に メソッドの札 [1030,640,780,110] (文字 closingHour() [1056,670,380,50])。
// 4: 3 に 上向きの矢印 [1430,640]→[1430,422]、下向きの矢印 [1600,426]→[1600,636]、文字 super.closingHour() [1040,472,300,36]、17 の札 (中心 x 1600、y 450→610、70×44)。
// 5: 4 の矢印は灰色。戻り値のマス [1480,657,300,76] (17 + 1 = 18)。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  Canvas,
  Cell,
  codeLines,
  codePane,
  easeInOut,
  easeOut,
  grey,
  ink,
  mono,
  monoStyle,
  NameTag,
  pink,
  popGroup,
  useMotionTime,
  violet,
  white,
} from "./hours-parts";

function MethodCard({ y, color, p }: { y: number; color: string; p: number }) {
  return (
    <g style={popGroup(p, 1420, y + 55)}>
      <rect
        x={1030}
        y={y}
        width={780}
        height={110}
        rx={16}
        fill={white}
        stroke={color}
        strokeWidth={5}
      />
      <text
        x={1056}
        y={y + 56}
        fontSize={34}
        fontFamily={mono}
        fontWeight={700}
        fill={color}
        dominantBaseline="central"
        style={monoStyle}
      >
        closingHour()
      </text>
    </g>
  );
}

function Pointer({
  x1,
  y1,
  x2,
  y2,
  color,
  p,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  p: number;
}) {
  const dir = y2 > y1 ? -1 : 1;
  return (
    <path
      d={`M${x1} ${y1} L${x2} ${y2} M${x2 - 14} ${y2 + dir * 22} L${x2} ${y2} L${x2 + 14} ${y2 + dir * 22}`}
      fill="none"
      stroke={color}
      strokeWidth={7}
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity={p}
    />
  );
}

export default function HoursSuperCall({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.5, 1.5, 1.5, 1.5, 2, 1.5]);
  const upperTag = easeOut(progress(0, 0.1, 0.6));
  const upperCard = easeOut(progress(0, 0.3, 0.8));
  const upperCell = easeOut(progress(1, 0.2, 0.7));
  const lowerTag = easeOut(progress(2, 0.2, 0.7));
  const lowerCard = easeOut(progress(3, 0.2, 0.7));
  const call = easeOut(progress(4, 0.1, 0.5));
  const back = easeOut(progress(4, 0.5, 0.9));
  const chipMove = easeInOut(progress(4, 0.5, 1.3));
  const chipY = 450 + (610 - 450) * chipMove;
  const toGrey = progress(5, 0, 0.3);
  const arrowColor = toGrey > 0.5 ? grey : pink;
  const lowerCell = easeOut(progress(5, 0.2, 0.7));
  return (
    <Canvas>
      <CodePane
        lines={codeLines}
        {...codePane}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [5] },
          { at: beats[3].start, lines: [6] },
          { at: beats[4].start, lines: [7] },
        ]}
        underlines={[
          { line: 1, text: "closingHour", color: blue, from: beats[0].start, to: beats[1].start },
          { line: 2, text: "17", color: blue, from: beats[1].start, to: beats[2].start },
          {
            line: 5,
            text: "WeekendHours",
            color: violet,
            from: beats[2].start,
            to: beats[3].start,
          },
          {
            line: 6,
            text: "override closingHour",
            color: violet,
            from: beats[3].start,
            to: beats[4].start,
          },
          {
            line: 7,
            text: "super.closingHour()",
            color: pink,
            from: beats[4].start,
            to: beats[5].start,
          },
          { line: 7, text: "+ 1", color: pink, from: beats[5].start },
        ]}
      />
      <NameTag x={1030} y={230} w={260} color={blue} label="DeskHours" p={upperTag} />
      <MethodCard y={310} color={blue} p={upperCard} />
      <Cell x={1480} y={327} w={300} h={76} color={blue} label="17" p={upperCell} fontSize={44} />
      <NameTag x={1030} y={560} w={330} color={violet} label="WeekendHours" p={lowerTag} />
      <MethodCard y={640} color={violet} p={lowerCard} />
      <Pointer x1={1430} y1={640} x2={1430} y2={422} color={arrowColor} p={call} />
      <Pointer x1={1600} y1={426} x2={1600} y2={636} color={arrowColor} p={back} />
      <text
        x={1040}
        y={490}
        fontSize={26}
        fontFamily={mono}
        fontWeight={700}
        fill={toGrey > 0.5 ? ink : pink}
        dominantBaseline="central"
        opacity={call}
        style={monoStyle}
      >
        super.closingHour()
      </text>
      <g opacity={back * (1 - toGrey)}>
        <rect x={1565} y={chipY - 22} width={70} height={44} rx={10} fill={pink} />
        <text
          x={1600}
          y={chipY + 1}
          fontSize={30}
          fontFamily={mono}
          fontWeight={700}
          fill={white}
          textAnchor="middle"
          dominantBaseline="central"
          style={monoStyle}
        >
          17
        </text>
      </g>
      <Cell
        x={1480}
        y={657}
        w={300}
        h={76}
        color={violet}
        label="17 + 1 = 18"
        p={lowerCell}
        fontSize={36}
      />
    </Canvas>
  );
}
