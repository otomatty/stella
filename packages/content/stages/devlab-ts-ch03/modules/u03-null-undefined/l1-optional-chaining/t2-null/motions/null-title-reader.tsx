// 0: 機械と null のカード、「無いと決めた」を出す。
// 1: undefined のカードと「まだ入れていない」を出す。
// 2: 二つの札を消し、null のカードを持ち上げて口へ差し込む。
// 3: length を薄くし、右に「読まない」、結果に紫の undefined を出す。
// 4: 「読まない」を消し、?? 0 の4文字ぶんに桃色の下線を引き、結果を青い 0 に替える。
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

function BookCard({ value }: { value: "null" | "undefined" }) {
  return (
    <g>
      <rect x={-180} y={-100} width={360} height={200} rx={24} fill={grey} />
      <rect x={-160} y={-78} width={10} height={54} rx={2} fill={white} />
      <rect x={-146} y={-78} width={42} height={54} rx={3} fill={white} />
      <text x={28} y={-32} textAnchor="middle" fontSize={36} fill={ink}>
        題名
      </text>
      <rect x={-140} y={-4} width={280} height={80} rx={12} fill={white} />
      <text
        y={49}
        textAnchor="middle"
        fontFamily="JetBrains Mono"
        fontSize={36}
        fill={violet}
        style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
      >
        {value}
      </text>
    </g>
  );
}

export default function NullTitleReader({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  // 短い読み上げでも、次の文が始まる前にカードを通し終えます。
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
  const emptyOpening = enter(1);
  const labels = at(2) < 0 ? 1 : 0;
  const titleLift = progress(2, 0, 0.35);
  const titleApproach = progress(2, 0.35, 0.95);
  const titleIn = progress(2, 0.95, 1.75);
  const skipped = enter(3);
  const skipLabel = skipped * (1 - progress(4, 0, 0.25));
  const emptyResult = skipped * (1 - progress(4, 0, 0.25));
  const fallbackHighlight = enter(4);
  const fallbackResult = progress(4, 0.25, 0.55);
  const titleX = interpolate(titleApproach, [0, 1], [320, 930]);
  // 左で持ち上げてから水平に運び、待っている下のカードには重ねません。
  const titleY = interpolate(titleLift, [0, 1], [275, 165]) + titleIn * 310;

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {/* y=960 以降は字幕用。背景の面は置きません。 */}
      <defs>
        <clipPath id="null-title-card-path">
          <path d="M0 0 H1920 V345 H540 V960 H0 Z" />
        </clipPath>
      </defs>

      <g opacity={opening} transform={`${enterTransform(960, 500, opening)} translate(-960 -500)`}>
        {/* 手本と同じ上面・前面・側面と、上面の差し込み口。 */}
        <path d="M570 400 L630 300 H1350 L1290 400 Z" fill={topGrey} />
        <path d="M1290 400 L1350 300 V650 L1290 750 Z" fill={sideGrey} />
        <rect x={570} y={400} width={720} height={350} rx={24} fill={grey} />
        <rect x={720} y={335} width={420} height={20} rx={10} fill={ink} />

        <rect x={600} y={424} width={660} height={72} rx={12} fill={white} />
        {/* 空白も座標で確保して22文字 × 24px。式の右端は1152で、パネル右端まで108px空けます。 */}
        <g fontFamily="JetBrains Mono" fontSize={40} xmlSpace="preserve">
          <text
            x={624}
            y={473}
            textLength={216}
            lengthAdjust="spacingAndGlyphs"
            fill={ink}
            style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
          >
            bookTitle
          </text>
          <text
            x={840}
            y={473}
            textLength={48}
            lengthAdjust="spacingAndGlyphs"
            fill={violet}
            style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
          >
            ?.
          </text>
          <text
            x={888}
            y={473}
            textLength={144}
            lengthAdjust="spacingAndGlyphs"
            fill={blue}
            opacity={1 - 0.7 * skipped}
            style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
          >
            length
          </text>
          <text
            x={1056}
            y={473}
            textLength={48}
            lengthAdjust="spacingAndGlyphs"
            fill={ink}
            style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
          >
            ??
          </text>
          <text
            x={1128}
            y={473}
            textLength={24}
            lengthAdjust="spacingAndGlyphs"
            fill={ink}
            style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
          >
            0
          </text>
        </g>
        <rect
          x={1056}
          y={483}
          width={96}
          height={6}
          rx={3}
          fill={pink}
          opacity={fallbackHighlight}
        />

        <rect x={600} y={518} width={660} height={80} rx={14} fill={white} />
        <text x={624} y={572} fontFamily="Noto Sans JP" fontSize={36} fill={ink}>
          結果
        </text>
        <text
          x={980}
          y={576}
          textAnchor="middle"
          fontFamily="JetBrains Mono"
          fontSize={52}
          fill={violet}
          opacity={emptyResult}
          style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
        >
          undefined
        </text>
        <text
          x={980}
          y={576}
          textAnchor="middle"
          fontFamily="JetBrains Mono"
          fontSize={52}
          fill={blue}
          opacity={fallbackResult}
          style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
        >
          0
        </text>

        <circle cx={1220} cy={640} r={12} fill={pink} />
        <rect x={630} y={628} width={240} height={12} rx={6} fill={sideGrey} />
        <rect x={630} y={660} width={180} height={12} rx={6} fill={sideGrey} />
        <rect x={605} y={695} width={650} height={42} rx={15} fill={sideGrey} />
        <rect x={615} y={719} width={630} height={24} rx={12} fill={ink} />
        <circle cx={640} cy={731} r={8} fill={grey} />
        <circle cx={1220} cy={731} r={8} fill={grey} />

        <g clipPath="url(#null-title-card-path)">
          <g transform={`translate(${titleX} ${titleY})`}>
            <BookCard value="null" />
          </g>
          <g opacity={emptyOpening} transform="translate(320 600)">
            <BookCard value="undefined" />
          </g>
        </g>

        <text x={320} y={140} textAnchor="middle" fontSize={36} fill={ink} opacity={labels}>
          無いと決めた
        </text>
        <text
          x={320}
          y={455}
          textAnchor="middle"
          fontSize={36}
          fill={ink}
          opacity={emptyOpening * labels}
        >
          まだ入れていない
        </text>
        <text x={1400} y={473} fontSize={40} fill={violet} opacity={skipLabel}>
          読まない
        </text>
      </g>
    </svg>
  );
}
