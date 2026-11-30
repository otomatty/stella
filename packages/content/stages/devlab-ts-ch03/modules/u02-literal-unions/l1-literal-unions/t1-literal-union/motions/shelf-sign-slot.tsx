// 通常の読み上げ文だけを数えます。term・dialog は共通処理が表示します。
// 0: 機械、左の二枚のカード、候補の札を左から順に出します。
// 1: "図鑑" を左で持ち上げ、口の上へ運び、カードと候補を囲みます。
// 2: 枠を消してカードを差し込み、排出口から案内の紙を出します。
// 3: 紙を消し、"雑誌" を運び、候補を順に薄くして説明を出します。
// 4: カードを24px戻し、✕と「渡せない」を出します。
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
const mono = {
  fontFamily: "JetBrains Mono, Noto Sans JP",
  style: { fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' },
} as const;

function WordCard({ value, color }: { value: string; color: string }) {
  return (
    <g>
      <rect x={-150} y={-75} width={300} height={150} rx={24} fill={color} />
      <text {...mono} textAnchor="middle" dominantBaseline="central" fontSize={56} fill={white}>
        {value}
      </text>
    </g>
  );
}

function Receipt() {
  return (
    <g>
      <path
        d={[
          "M-300 -120 H268 L300 -88 V110 L270 100 L240 110 L210 100 L180 110",
          "L150 100 L120 110 L90 100 L60 110 L30 100 L0 110 L-30 100 L-60 110",
          "L-90 100 L-120 110 L-150 100 L-180 110 L-210 100 L-240 110 L-270 100 L-300 110 Z",
        ].join(" ")}
        fill={grey}
      />
      <path d="M268 -120 V-88 H300 Z" fill={white} />
      <text y={-35} textAnchor="middle" fontSize={48}>
        案内
      </text>
      <text y={38} textAnchor="middle" fontSize={56} fill={violet}>
        図鑑はこちら
      </text>
    </g>
  );
}

export default function ShelfSignSlot({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  const pace = (index: number) => {
    const beat = beats[index];
    return beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / 2.2) : 1;
  };
  const progress = (index: number, start: number, end: number) =>
    interpolate(at(index), [start * pace(index), end * pace(index)], [0, 1], clamp);
  const enter = (index: number, delay = 0) =>
    at(index) < delay * pace(index)
      ? 0
      : Math.min(
          1,
          spring({
            frame: (at(index) - delay * pace(index)) * fps,
            fps,
            config: { damping: 24, overshootClamping: true },
          }),
        );

  const opening = enter(0);
  const lift = progress(1, 0, 0.45);
  const approach = progress(1, 0.45, 1.2);
  const matched = progress(1, 1.2, 1.45) * (1 - progress(2, 0, 0.2));
  const insert = progress(2, 0.2, 0.85);
  const print = progress(2, 0.95, 1.85);
  const paperFade = 1 - progress(3, 0, 0.25);
  const otherLift = progress(3, 0.3, 0.75);
  const otherApproach = progress(3, 0.75, 1.3);
  const noMatch = progress(3, 1.3, 1.5);
  const recoil = progress(4, 0, 0.4);
  const rejected = enter(4, 0.4);
  const cardX = interpolate(approach, [0, 1], [300, 960]);
  const cardY = interpolate(lift, [0, 1], [360, 190]) + insert * 220;
  const otherX = interpolate(otherApproach, [0, 1], [300, 960]);
  const otherY = interpolate(otherLift, [0, 1], [620, 190]) - recoil * 24;

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      <defs>
        <clipPath id="shelf-sign-card-path">
          <path d="M0 0 H1920 V318 H520 V960 H0 Z" />
        </clipPath>
        <clipPath id="shelf-sign-output">
          <rect x={630} y={740} width={600} height={195} />
        </clipPath>
      </defs>
      {/* y=940より下は字幕用。紙は935で止めます。 */}
      <g opacity={opening} transform={`${enterTransform(960, 500, opening)} translate(-960 -500)`}>
        <path d="M570 380 L630 280 H1350 L1290 380 Z" fill={topGrey} />
        <path d="M1290 380 L1350 280 V660 L1290 760 Z" fill={sideGrey} />
        <rect x={570} y={380} width={720} height={380} rx={24} fill={grey} />
        <rect x={760} y={318} width={400} height={20} rx={10} fill={ink} />
        <rect x={600} y={404} width={660} height={70} rx={14} fill={white} />
        <text
          {...mono}
          x={930}
          y={439}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={48}
        >
          shelfSign
        </text>
        <rect x={600} y={494} width={660} height={66} rx={12} fill={white} />
        <text
          {...mono}
          x={930}
          y={527}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={40}
          xmlSpace="preserve"
        >
          <tspan>shelf: </tspan>
          <tspan fill={violet}>Shelf</tspan>
        </text>
        {['"絵本"', '"図鑑"', '"小説"'].map((value, index) => {
          const show = enter(0, 0.15 * (index + 1));
          const dim = 1 - 0.65 * progress(3, 1.3 + index * 0.15, 1.5 + index * 0.15);
          return (
            <g
              key={value}
              opacity={show * dim}
              transform={enterTransform(710 + index * 220, 620, show)}
            >
              <rect x={-100} y={-40} width={200} height={80} rx={14} fill={white} />
              <text {...mono} textAnchor="middle" dominantBaseline="central" fontSize={40}>
                {value}
              </text>
            </g>
          );
        })}
        <rect
          x={830}
          y={580}
          width={200}
          height={80}
          rx={14}
          fill="none"
          stroke={pink}
          strokeWidth={4}
          opacity={matched}
        />
        <rect x={605} y={690} width={650} height={40} rx={15} fill={sideGrey} />
        <rect x={615} y={712} width={630} height={22} rx={11} fill={ink} />
        <g clipPath="url(#shelf-sign-output)">
          <g opacity={paperFade} transform={`translate(930 ${600 + print * 225})`}>
            <Receipt />
          </g>
        </g>
      </g>
      <g clipPath="url(#shelf-sign-card-path)" opacity={opening}>
        <g transform={`translate(${cardX} ${cardY})`}>
          <WordCard value={'"図鑑"'} color={blue} />
          <rect
            x={-156}
            y={-81}
            width={312}
            height={162}
            rx={28}
            fill="none"
            stroke={pink}
            strokeWidth={4}
            opacity={matched}
          />
        </g>
        <g transform={`translate(${otherX} ${otherY})`}>
          <WordCard value={'"雑誌"'} color={violet} />
        </g>
      </g>
      <text
        x={1560}
        y={165}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={40}
        opacity={noMatch}
      >
        一致する候補が無い
      </text>
      <g opacity={rejected} transform={enterTransform(1240, 165, rejected)}>
        <path d="M-30 -30 L30 30 M30 -30 L-30 30" fill="none" stroke={pink} strokeWidth={8} />
      </g>
      <g opacity={rejected} transform={enterTransform(1560, 235, rejected)}>
        <text textAnchor="middle" dominantBaseline="central" fontSize={40} fill={ink}>
          渡せない
        </text>
      </g>
    </svg>
  );
}
