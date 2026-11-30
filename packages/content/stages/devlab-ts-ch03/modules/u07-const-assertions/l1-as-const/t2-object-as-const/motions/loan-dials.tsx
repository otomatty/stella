// 0: 台・脚・案内板と「貸出日数」の帯を出し、short 7 日、long 14 日を順に出します。
// 1: 各行に number の型の札を、台の下にオブジェクトの型の帯を出します。
// 2: 回す矢印を出し、short の窓の数字を上へ流して7から30へ変えます。
// 3: 矢印を消し、数字を下へ戻してから、型の札を7・14、型の帯をreadonlyにします。
// 4: 各行の「日」の右に錠前を出し、shortを30pxだけ上へずらして戻し、✕と「回せない」を出します。
// 5: ✕・説明・矢印を消し、2つの型の札をpinkの枠で囲みます。
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const blue = "#2563EB";
const violet = "#8330C7";
const grey = "#DDDDE2";
const topGrey = "#EEEEF1";
const sideGrey = "#B8B8C2";
const white = "#FFFFFF";
const ink = "#0E0E10";
const pink = "#E62F9A";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const enterTransform = (x: number, y: number, amount: number) =>
  `translate(${x} ${y}) scale(${0.94 + 0.06 * amount})`;

function DialRow({
  label,
  value,
  color,
  offset = 0,
  locked,
}: {
  label: string;
  value: string;
  color: string;
  offset?: number;
  locked: number;
}) {
  return (
    <g>
      <rect x={-360} y={-50} width={220} height={100} rx={14} fill={white} />
      <rect x={-80} y={-70} width={240} height={140} rx={18} fill={white} />
      <g
        fontFamily="JetBrains Mono, Noto Sans JP"
        textAnchor="middle"
        dominantBaseline="central"
        style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
      >
        <text x={-250} fontSize={52}>
          {label}
        </text>
        <defs>
          <clipPath id={`loan-dials-${label}`}>
            <rect x={-80} y={-70} width={240} height={140} rx={18} />
          </clipPath>
        </defs>
        <g clipPath={`url(#loan-dials-${label})`}>
          <g transform={`translate(0 ${offset})`} fontSize={104} fill={color}>
            <text x={40}>{value}</text>
            {label === "short" && (
              <text x={40} y={160}>
                30
              </text>
            )}
          </g>
        </g>
      </g>
      <text x={210} fontSize={52} dominantBaseline="central">
        日
      </text>
      {/* 錠前は「日」の右、案内板の内側のx=1290に置きます。 */}
      <g opacity={locked} transform={enterTransform(330, 0, locked)}>
        <path d="M-14 -4 V-18 A14 14 0 0 1 14 -18 V-4" fill="none" stroke={ink} strokeWidth={8} />
        <rect x={-22} y={-7} width={44} height={36} rx={8} fill={ink} />
      </g>
    </g>
  );
}

function TypePlate({ value, color, literal }: { value: string; color: string; literal: number }) {
  return (
    <g>
      <rect x={-140} y={-40} width={280} height={80} rx={16} fill={topGrey} />
      <g
        fontFamily="JetBrains Mono, Noto Sans JP"
        fontSize={44}
        textAnchor="middle"
        dominantBaseline="central"
        style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
      >
        <text opacity={1 - literal} fill={violet}>
          number
        </text>
        <text opacity={literal} fill={color}>
          {value}
        </text>
      </g>
    </g>
  );
}

export default function LoanDials({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  const pace = (index: number) => {
    const beat = beats[index];
    return beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / 2.2) : 1;
  };
  const progress = (index: number, start: number, end: number) =>
    interpolate(at(index), [start * pace(index), end * pace(index)], [0, 1], clamp);
  // 登場も文の長さに合わせて縮め、バウンドせず0.3秒相当で等倍にします。
  const enter = (index: number, delay = 0) =>
    at(index) < delay * pace(index)
      ? 0
      : Math.min(
          1,
          spring({
            frame: (at(index) / pace(index) - delay) * fps,
            fps,
            durationInFrames: Math.max(1, Math.round(0.3 * fps)),
            config: { damping: 24, overshootClamping: true },
          }),
        );

  const opening = enter(0);
  const short = enter(0, 0.4);
  const long = enter(0, 0.8);
  const types = enter(1);
  const turnArrow = enter(2) * (1 - progress(3, 0, 0.2));
  const turn = progress(2, 0.4, 1.15);
  const reset = progress(3, 0.25, 0.95);
  const literal = progress(3, 1.1, 1.65);
  const locked = enter(4);
  const retryArrow = enter(4, 0.35) * (1 - progress(5, 0, 0.25));
  const nudge = progress(4, 0.7, 0.9) - progress(4, 0.9, 1.15);
  const rejected = enter(4, 0.95) * (1 - progress(5, 0, 0.25));
  const highlight = enter(5, 0.3);
  const arrow = turnArrow + retryArrow;
  const offset = -160 * (turn - reset) - 30 * nudge;

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {/* y=960以降は字幕用。背景の床や壁は置きません。 */}
      <g opacity={opening} transform={`${enterTransform(960, 470, opening)} translate(-960 -470)`}>
        <rect x={560} y={150} width={800} height={500} rx={24} fill={grey} />
        <rect x={640} y={650} width={24} height={110} fill={sideGrey} />
        <rect x={1256} y={650} width={24} height={110} fill={sideGrey} />
        <rect x={520} y={760} width={880} height={30} rx={14} fill={topGrey} />
        <rect x={600} y={172} width={720} height={60} rx={14} fill={white} />
        <text x={960} y={202} fontSize={44} textAnchor="middle" dominantBaseline="central">
          貸出日数
        </text>
      </g>

      <g opacity={short} transform={enterTransform(960, 360, short)}>
        <DialRow label="short" value="7" color={blue} offset={offset} locked={locked} />
      </g>
      <g opacity={long} transform={enterTransform(960, 530, long)}>
        <DialRow label="long" value="14" color={violet} locked={locked} />
      </g>

      <g opacity={types} transform={enterTransform(1580, 360, types)}>
        <TypePlate value="7" color={blue} literal={literal} />
      </g>
      <g opacity={types} transform={enterTransform(1580, 530, types)}>
        <TypePlate value="14" color={violet} literal={literal} />
      </g>
      <g opacity={types} transform={`${enterTransform(960, 870, types)} translate(-960 -870)`}>
        <rect x={260} y={830} width={1400} height={80} rx={18} fill={topGrey} />
        <text x={292} y={870} fontSize={36} dominantBaseline="central">
          型
        </text>
        <g
          fontFamily="JetBrains Mono, Noto Sans JP"
          fontSize={40}
          dominantBaseline="central"
          style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
        >
          <text x={368} y={870} opacity={1 - literal} xmlSpace="preserve">
            {"{ short: number; long: number; }"}
          </text>
          <text x={368} y={870} opacity={literal} xmlSpace="preserve">
            <tspan>{"{ "}</tspan>
            <tspan fill={violet}>readonly</tspan>
            <tspan>{" short: "}</tspan>
            <tspan fill={blue}>7</tspan>
            <tspan>{"; "}</tspan>
            <tspan fill={violet}>readonly</tspan>
            <tspan>{" long: "}</tspan>
            <tspan fill={violet}>14</tspan>
            <tspan>{"; }"}</tspan>
          </text>
        </g>
      </g>

      <g opacity={arrow} transform={enterTransform(1000, 262, arrow)}>
        <path d="M0 18 A18 18 0 1 1 18 0" fill="none" stroke={pink} strokeWidth={8} />
        <path d="M9 -3 L18 10 L27 -3 Z" fill={pink} />
      </g>
      {/* 説明の右端はx=460。案内板の左端x=560との間を空けます。 */}
      <g opacity={rejected} transform={enterTransform(380, 360, rejected)}>
        <path d="M-26 -26 L26 26 M26 -26 L-26 26" fill="none" stroke={pink} strokeWidth={8} />
        <text y={86} textAnchor="middle" fontSize={40}>
          回せない
        </text>
      </g>
      {[360, 530].map((y) => (
        <g key={y} opacity={highlight} transform={enterTransform(1580, y, highlight)}>
          <rect
            x={-140}
            y={-40}
            width={280}
            height={80}
            rx={16}
            fill="none"
            stroke={pink}
            strokeWidth={4}
          />
        </g>
      ))}
    </svg>
  );
}
