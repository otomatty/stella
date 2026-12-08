// 文と動きの対応 (左にコード、右に図)
// 0 「コードでは、点検の記録は配列 desks です。」2 行目を明るくし、desks に青の下線。青の札 desks と配列 [12] が出る。
// 1 「クラスの外へは、checkedDesks が一覧を返します。」3 行目を明るくし、checkedDesks にピンクの下線。図は変えない。
// 2 「スプレッド構文で、記録とは別の配列を作って返します。」4 行目を明るくし、[...this.desks] にピンクの下線。
//   青の配列の下に、もう 1 つの配列 [12] が出る (まだ名前の札なし)。つながる線は描かない。
// 3 「画面の側は、その配列を displayedDesks に受け取ります。」8 行目を明るくし、displayedDesks に紫の下線。紫の札が付く。
// 4 「画面用の配列に 13 を足します。」9 行目を明るくする。紫の配列が [12, 13] に。
// 5 「点検の記録は、12 だけのままです。」2 行目を明るくする。青の配列 [12] をピンクの枠で囲み、横に緑の○。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,407]、1 行 39px)
// 0: 青の札 [1060,230,200,60]、青の配列 [1060,310,124,100]。
// 2: 下の配列 [1060,570,124,100]。
// 3: 紫の札 [1060,690,360,60]。
// 4: 紫の配列 [1060,570,234,100]。
// 5: ピンクの枠 [1050,300,144,120]、緑の○ [1240,334,52,52] (中心 [1266,360])。

import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";

const blue = "#2563EB";
const violet = "#8330C7";
const pink = "#E62F9A";
const grey = "#DDDDE2";
const green = "#12A150";
const ink = "#0E0E10";
const white = "#FFFFFF";
const mono = "JetBrains Mono";
const monoStyle = {
  fontVariantLigatures: "none",
  fontFeatureSettings: '"liga" 0, "calt" 0',
} as const;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const lines = [
  "class DeskCheckLog {",
  "  private readonly desks: number[] = [12];",
  "  checkedDesks(): number[] {",
  "    return [...this.desks];",
  "  }",
  "}",
  "const log = new DeskCheckLog();",
  "const displayedDesks = log.checkedDesks();",
  "displayedDesks.push(13);",
];

const left = 1060;
const blueY = 310;
const violetY = 570;
const chipH = 68;
const numberW = 100;

/** 出る要素は 0.94 倍から等倍へのフェードイン (中心 cx, cy)。 */
function popGroup(p: number, cx: number, cy: number) {
  const s = 0.94 + 0.06 * Math.min(1, p);
  return {
    opacity: Math.min(1, p * 1.5),
    transform: `translate(${cx * (1 - s)}px, ${cy * (1 - s)}px) scale(${s})`,
  };
}

function NameTag({
  x,
  y,
  width,
  color,
  name,
  p,
}: {
  x: number;
  y: number;
  width: number;
  color: string;
  name: string;
  p: number;
}) {
  return (
    <g style={popGroup(p, x + width / 2, y + 30)}>
      <rect x={x} y={y} width={width} height={60} rx={14} fill={color} />
      <text
        x={x + width / 2}
        y={y + 31}
        fontSize={34}
        fontFamily={mono}
        fontWeight={700}
        fill={white}
        textAnchor="middle"
        dominantBaseline="central"
        style={monoStyle}
      >
        {name}
      </text>
    </g>
  );
}

function NumberChip({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={numberW}
        height={chipH}
        rx={16}
        fill={white}
        stroke={ink}
        strokeWidth={3}
      />
      <text
        x={x + numberW / 2}
        y={y + chipH / 2}
        fontSize={44}
        fontFamily={mono}
        textAnchor="middle"
        dominantBaseline="central"
        style={monoStyle}
      >
        {label}
      </text>
    </g>
  );
}

function ArrayBox({
  y,
  p,
  second,
}: {
  y: number;
  p: number;
  /** 0 → 1 で 2 つ目の 13 が入る。 */
  second: number;
}) {
  const width = 24 + numberW + (numberW + 10) * second;
  return (
    <g style={popGroup(p, left + width / 2, y + 50)}>
      <rect
        x={left}
        y={y}
        width={width}
        height={100}
        rx={18}
        fill={white}
        stroke={grey}
        strokeWidth={6}
      />
      <NumberChip x={left + 12} y={y + 16} label="12" />
      <g opacity={second}>
        <NumberChip x={left + 12 + numberW + 10} y={y + 16} label="13" />
      </g>
    </g>
  );
}

function Check({ p }: { p: number }) {
  const cx = 1266;
  const cy = 360;
  return (
    <g
      style={popGroup(p, cx, cy)}
      fill="none"
      stroke={green}
      strokeWidth={8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx={cx} cy={cy} r={26} />
      <path d={`M${cx - 12} ${cy} L${cx - 3} ${cy + 10} L${cx + 13} ${cy - 10}`} />
    </g>
  );
}

export default function DesksCopyOut({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const at = beatClock(beats, [1.0, 1.0, 1.2, 1.0, 1.0, 1.0]);
  const progress = (beat: number, from = 0, to = 0.35) =>
    interpolate(time, [at(beat, from), at(beat, to)], [0, 1], clamp);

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
        lines={lines}
        x={24}
        y={257}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: -0.3, lines: [1] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [7] },
          { at: beats[4].start, lines: [8] },
          { at: beats[5].start, lines: [1] },
        ]}
        underlines={[
          { line: 1, text: "desks", color: blue, from: beats[0].start, to: beats[1].start },
          { line: 2, text: "checkedDesks", color: pink, from: beats[1].start, to: beats[2].start },
          {
            line: 3,
            text: "[...this.desks]",
            color: pink,
            from: beats[2].start,
            to: beats[3].start,
          },
          {
            line: 7,
            text: "displayedDesks",
            color: violet,
            from: beats[3].start,
            to: beats[4].start,
          },
        ]}
      />
      <NameTag x={left} y={230} width={200} color={blue} name="desks" p={progress(0, 0.2, 0.6)} />
      <ArrayBox y={blueY} p={progress(0, 0.3, 0.7)} second={0} />
      <ArrayBox y={violetY} p={progress(2, 0.2, 0.7)} second={progress(4, 0.2, 0.7)} />
      <NameTag
        x={left}
        y={690}
        width={360}
        color={violet}
        name="displayedDesks"
        p={progress(3, 0.2, 0.6)}
      />
      <rect
        x={left - 10}
        y={blueY - 10}
        width={144}
        height={120}
        rx={24}
        fill="none"
        stroke={pink}
        strokeWidth={6}
        opacity={progress(5, 0.1, 0.5)}
      />
      <Check p={progress(5, 0.5, 0.9)} />
    </svg>
  );
}
