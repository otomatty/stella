// 0: 題名を読む機械と、左で待つ二枚の蔵書カードを出す。
// 1: 「海の本」を持ち上げて口へ差し込み、結果に青い 3 を出す。
// 2: 3 を消し、灰のカードを口の70px上で止め、✕と「読めない」を出して24px戻す。
// 3: ✕と説明を消し、式に ? を足して . を紫にし、?. に下線を引く。灰のカードは口の上で待つ。
// 4: 灰のカードを差し込み、紫の . はそのまま、length の6文字だけを薄くして右に「読まない」を出す。
// 5: ?. の下線を消し、結果に紫の undefined を出して結果の窓を囲む。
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

function BookCard({ hasTitle }: { hasTitle: boolean }) {
  return (
    <g>
      <rect x={-180} y={-100} width={360} height={200} rx={24} fill={hasTitle ? blue : grey} />
      <rect x={-160} y={-78} width={10} height={54} rx={2} fill={white} />
      <rect x={-146} y={-78} width={42} height={54} rx={3} fill={white} />
      <text x={28} y={-32} textAnchor="middle" fontSize={36} fill={hasTitle ? white : ink}>
        題名
      </text>
      {hasTitle ? (
        <text y={62} textAnchor="middle" fontFamily="Noto Sans JP" fontSize={64} fill={white}>
          海の本
        </text>
      ) : (
        <g>
          <rect x={-140} y={-4} width={280} height={80} rx={12} fill={white} />
          <text
            y={49}
            textAnchor="middle"
            fontFamily="JetBrains Mono"
            fontSize={36}
            fill={violet}
            style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
          >
            undefined
          </text>
        </g>
      )}
    </g>
  );
}

export default function TitleLengthReader({ beats }: MotionProps) {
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
  const titleLift = progress(1, 0, 0.35);
  const titleApproach = progress(1, 0.35, 0.95);
  const titleIn = progress(1, 0.95, 1.75);
  const titleResult = progress(1, 1.8, 2.1) * (1 - progress(2, 0, 0.3));
  const emptyLift = progress(2, 0, 0.35);
  const emptyApproach = progress(2, 0.35, 0.95);
  const recoil = progress(2, 1.35, 1.8);
  const rejected = enter(2, 1) * (1 - progress(3, 0, 0.25));
  const optional = enter(3);
  const optionalHighlight = optional * (1 - progress(5, 0, 0.25));
  const emptyIn = progress(4, 0, 0.8);
  const skipped = enter(4);
  const emptyResult = enter(5);
  const titleX = interpolate(titleApproach, [0, 1], [320, 930]);
  const titleY = interpolate(titleLift, [0, 1], [275, 165]) + titleIn * 310;
  const emptyX = interpolate(emptyApproach, [0, 1], [320, 930]);
  // 左で持ち上げてから水平に運び、差し込みが始まるまで口の上で待ちます。
  const emptyY = interpolate(emptyLift, [0, 1], [600, 165]) - recoil * 24 + emptyIn * 310;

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
        <clipPath id="title-length-card-path">
          <path d="M0 0 H1920 V345 H540 V960 H0 Z" />
        </clipPath>
        <clipPath id="title-length-optional">
          <rect x={840} y={430} width={24 * optional} height={60} />
        </clipPath>
      </defs>

      <g opacity={opening} transform={`${enterTransform(960, 500, opening)} translate(-960 -500)`}>
        {/* 手本と同じ上面・前面・側面と、上面の差し込み口。 */}
        <path d="M570 400 L630 300 H1350 L1290 400 Z" fill={topGrey} />
        <path d="M1290 400 L1350 300 V650 L1290 750 Z" fill={sideGrey} />
        <rect x={570} y={400} width={720} height={350} rx={24} fill={grey} />
        <rect x={720} y={335} width={420} height={20} rx={10} fill={ink} />

        <rect x={600} y={424} width={660} height={72} rx={12} fill={white} />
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
          <g clipPath="url(#title-length-optional)" opacity={optional}>
            <g transform={`translate(${16 * (1 - optional)} 0)`}>
              <text
                x={840}
                y={473}
                textLength={24}
                lengthAdjust="spacingAndGlyphs"
                fill={violet}
                style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
              >
                ?
              </text>
            </g>
          </g>
          <text
            x={840 + 24 * optional}
            y={473}
            textLength={24}
            lengthAdjust="spacingAndGlyphs"
            fill={optional > 0 ? violet : blue}
            style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
          >
            .
          </text>
          <text
            x={864 + 24 * optional}
            y={473}
            textLength={144}
            lengthAdjust="spacingAndGlyphs"
            fill={blue}
            opacity={1 - 0.7 * skipped}
            style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
          >
            length
          </text>
        </g>
        <rect
          x={840}
          y={483}
          width={48}
          height={6}
          rx={3}
          fill={pink}
          opacity={optionalHighlight}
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
          fill={blue}
          opacity={titleResult}
          style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
        >
          3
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
        <rect
          x={600}
          y={518}
          width={660}
          height={80}
          rx={14}
          fill="none"
          stroke={pink}
          strokeWidth={4}
          opacity={emptyResult}
        />

        <circle cx={1220} cy={640} r={12} fill={pink} />
        <rect x={630} y={628} width={240} height={12} rx={6} fill={sideGrey} />
        <rect x={630} y={660} width={180} height={12} rx={6} fill={sideGrey} />
        <rect x={605} y={695} width={650} height={42} rx={15} fill={sideGrey} />
        <rect x={615} y={719} width={630} height={24} rx={12} fill={ink} />
        <circle cx={640} cy={731} r={8} fill={grey} />
        <circle cx={1220} cy={731} r={8} fill={grey} />

        <g clipPath="url(#title-length-card-path)">
          <g transform={`translate(${titleX} ${titleY})`}>
            <BookCard hasTitle={true} />
          </g>
          <g transform={`translate(${emptyX} ${emptyY})`}>
            <BookCard hasTitle={false} />
          </g>
        </g>

        <g opacity={rejected} transform={enterTransform(1240, 150, rejected)}>
          <path d="M-30 -30 L30 30 M30 -30 L-30 30" fill="none" stroke={pink} strokeWidth={8} />
          <text y={88} textAnchor="middle" fontSize={40} fill={pink}>
            読めない
          </text>
        </g>
        <text x={1400} y={473} fontSize={40} fill={violet} opacity={skipped}>
          読まない
        </text>
      </g>
    </svg>
  );
}
