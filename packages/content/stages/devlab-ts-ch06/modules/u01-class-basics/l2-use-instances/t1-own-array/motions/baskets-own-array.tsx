// 文と動きの対応 (左にコード、右に図)
// 0 「コードでは、かごは ReturnBasket クラスです。」1 行目を明るくする。図はまだ空。
// 1 「一覧 shelfCodes の初期値に、空の配列を書きます。」2 行目を明るくし、= [] にピンクの下線。
// 2 「一つ目を作ると、first に空の配列ができます。」4 行目を明るくし、first に青の下線。
//   青の枠の箱 (見出し first) と、shelfCodes の見出し・空の配列の枠が出る。
// 3 「二つ目を作ると、もう一度、空の配列を作ります。」5 行目を明るくし、second に紫の下線。
//   紫の枠の箱 (見出し second) と、その中の空の配列の枠が出る。
// 4 「second の配列は、first の配列とは別のものです。」2 つの配列の枠をピンクの枠で強調 (線でつながない)。
// 5 「B2 を、first の配列に足します。」6 行目を明るくする。青の箱の配列にマス "B2" が入り、強調を外す。
// 6 「second の配列は、空のままです。」紫の箱の配列をピンクの枠で強調。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,326]、1 行 45px)
// 2: 青の箱 [1040,230,840,260]、見出し first [1064,250,170,60]、shelfCodes の見出し [1070,318,200,40]、配列の枠 [1070,390,520,80]。
// 3: 2 に 紫の箱 [1040,540,840,260]、見出し second [1064,560,200,60]、shelfCodes の見出し [1070,628,200,40]、配列の枠 [1070,700,520,80]。
// 4: 配列の枠 2 つをピンクの枠 [1061,381,538,98]・[1061,691,538,98] で囲む。
// 5: 4 の強調を外し、青の配列にマス "B2" [1130,400,130,60]。
// 6: 紫の配列をピンクの枠 [1061,691,538,98] で囲む。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const blue = "#2563EB";
const violet = "#8330C7";
const pink = "#E62F9A";
const grey = "#DDDDE2";
const ink = "#0E0E10";
const white = "#FFFFFF";
const mono = "JetBrains Mono";
const monoStyle = { fontVariantLigatures: "none" } as const;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const code = [
  "class ReturnBasket {",
  "  shelfCodes: string[] = [];",
  "}",
  "const first = new ReturnBasket();",
  "const second = new ReturnBasket();",
  'first.shelfCodes.push("B2");',
];

const appear = (x: number, y: number, p: number) =>
  `translate(${x} ${y}) scale(${0.94 + 0.06 * p}) translate(${-x} ${-y})`;

function Bracket({ x, y, height, left }: { x: number; y: number; height: number; left: boolean }) {
  const d = left
    ? `M ${x + 38} ${y + 18} H ${x + 20} V ${y + height - 18} H ${x + 38}`
    : `M ${x - 38} ${y + 18} H ${x - 20} V ${y + height - 18} H ${x - 38}`;
  return (
    <path
      d={d}
      fill="none"
      stroke={ink}
      strokeWidth={6}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

function Basket({
  top,
  color,
  name,
  show,
  focus,
  cell,
}: {
  top: number;
  color: string;
  name: string;
  show: number;
  focus: number;
  cell: number;
}) {
  const box = { x: 1040, y: top, width: 840, height: 260 };
  const arrayTop = top + 160;
  const arrayLeft = 1070;
  const arrayWidth = 520;
  return (
    <g opacity={show} transform={appear(box.x + box.width / 2, top + 130, show)}>
      <rect
        x={box.x}
        y={box.y}
        width={box.width}
        height={box.height}
        rx={24}
        fill={white}
        stroke={color}
        strokeWidth={6}
      />
      <rect x={1064} y={top + 20} width={name.length * 20 + 70} height={60} rx={18} fill={color} />
      <text
        x={1064 + (name.length * 20 + 70) / 2}
        y={top + 50}
        textAnchor="middle"
        dominantBaseline="central"
        fill={white}
        fontFamily={mono}
        style={monoStyle}
        fontSize={32}
      >
        {name}
      </text>
      <text
        x={arrayLeft}
        y={top + 108}
        dominantBaseline="central"
        fontFamily={mono}
        style={monoStyle}
        fontSize={30}
        fill={ink}
      >
        shelfCodes
      </text>
      <rect
        x={arrayLeft - 9}
        y={arrayTop - 9}
        width={arrayWidth + 18}
        height={98}
        rx={28}
        fill="none"
        stroke={pink}
        strokeWidth={6}
        opacity={focus}
      />
      <rect
        x={arrayLeft}
        y={arrayTop}
        width={arrayWidth}
        height={80}
        rx={22}
        fill={white}
        stroke={grey}
        strokeWidth={6}
      />
      <Bracket x={arrayLeft} y={arrayTop} height={80} left />
      <Bracket x={arrayLeft + arrayWidth} y={arrayTop} height={80} left={false} />
      <g opacity={cell} transform={appear(1195, arrayTop + 40, cell)}>
        <rect
          x={1130}
          y={arrayTop + 10}
          width={130}
          height={60}
          rx={14}
          fill="#F4F4F6"
          stroke={grey}
          strokeWidth={3}
        />
        <text
          x={1195}
          y={arrayTop + 40}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={mono}
          style={monoStyle}
          fontSize={42}
          fontWeight={700}
          fill={ink}
        >
          B2
        </text>
      </g>
    </g>
  );
}

export default function BasketsOwnArray({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const elapsed = beatElapsed(beats, frame, fps);
  const progress = (index: number, duration = 0.45, delay = 0) => {
    const beat = beats[index];
    const pace = beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / 1.2) : 1;
    return interpolate(elapsed(index), [delay * pace, (delay + duration) * pace], [0, 1], clamp);
  };
  const first = progress(2, 0.4);
  const second = progress(3, 0.4);
  const compare = progress(4, 0.3);
  const release = progress(5, 0.3);
  const lastFocus = progress(6, 0.3);
  const cell = progress(5, 0.4, 0.2);
  const compareFocus = compare * (1 - release);

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      <CodePane
        lines={code}
        x={24}
        y={257}
        width={976}
        fontSize={30}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [4] },
          { at: beats[5].start, lines: [5] },
        ]}
        underlines={[
          { line: 1, text: "= []", color: pink, from: beats[1].start, to: beats[2].start },
          { line: 3, text: "first", color: blue, from: beats[2].start, to: beats[3].start },
          { line: 4, text: "second", color: violet, from: beats[3].start, to: beats[4].start },
        ]}
      />
      <Basket top={230} color={blue} name="first" show={first} focus={compareFocus} cell={cell} />
      <Basket
        top={540}
        color={violet}
        name="second"
        show={second}
        focus={Math.max(compareFocus, lastFocus)}
        cell={0}
      />
    </svg>
  );
}
