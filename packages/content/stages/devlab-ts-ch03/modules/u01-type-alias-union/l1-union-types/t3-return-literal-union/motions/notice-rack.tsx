// 通常の文だけを数えます。この場面には term・dialog の文はありません。
// 0: 機械・string の型パネル・受け皿を出し、true で電子の会員証を左寄りへ送る。
// 1: false に切り替え、会員カードも右寄りに収める。✕ は出さない。
// 2: 札と受け皿を薄く消し、型を二つの文字列に変え、左右の受け口を順に出す。
// 3: true に切り替え、電子の会員証を右の受け口に収める。
// 4: false に切り替え、紙の会員証を左の受け口に収める。
// 5: 会員カードを中央の上で止め、✕ と「合う場所がない」を出して24px戻す。
// 6: 会員カードと✕・説明を薄く消し、二枚の札を残して受け口全体を囲む。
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
const monoStyle = {
  fontVariantLigatures: "none",
  fontFeatureSettings: '"liga" 0, "calt" 0',
} as const;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const enterTransform = (x: number, y: number, amount: number) =>
  `translate(${x} ${y}) scale(${0.94 + 0.06 * amount})`;

function Notice({ value, color }: { value: string; color: string }) {
  return (
    <g>
      <rect x={-180} y={-60} width={360} height={120} rx={18} fill={color} />
      <text y={18} textAnchor="middle" fontSize={48} fill={white}>
        {value}
      </text>
    </g>
  );
}

export default function NoticeRack({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  // 短い読み上げでも、次の文が始まる前に札を収めます。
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
  const stringFade = 1 - progress(2, 0, 0.3);
  const union = progress(2, 0.3, 1.1);
  const leftRack = enter(2, 0.4);
  const rightRack = enter(2, 0.6);
  const switchPosition = 1 - progress(1, 0, 0.3) + progress(3, 0, 0.3) - progress(4, 0, 0.3);
  const digital = switchPosition >= 0.5;
  const rejectedFade = 1 - progress(6, 0, 0.3);
  const rejected = enter(5, 1.15);
  const recoil = progress(5, 1.4, 1.8);
  const oneValue = enter(6, 0.35);

  // 札の右端が口のx=760から現れ、横移動が終わってから下ろします。
  // 水平移動中の上下端は375..495。型パネルと受け皿の間に収まります。
  const cardPosition = (index: number, targetX: number) => {
    const across = progress(index, 0.4, 1.3);
    const down = progress(index, 1.35, 2);
    return `translate(${580 + (targetX - 580) * across} ${435 + 205 * down})`;
  };
  const rejectedX = 580 + 770 * progress(5, 0.4, 1.1) - 24 * recoil;

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {/* すべての絵をy=940より上に置き、机・床・壁は描きません。 */}
      <defs>
        <clipPath id="notice-rack-output">
          <rect x={760} y={360} width={1120} height={380} />
        </clipPath>
        <clipPath id="notice-rack-union">
          <rect x={984.5} y={265} width={747 * union} height={70} />
        </clipPath>
      </defs>

      <g opacity={opening} transform={`${enterTransform(960, 500, opening)} translate(-960 -500)`}>
        {/* 左の機械は見本と同じ三面の箱。名札とスイッチを前面に置きます。 */}
        <path d="M160 320 L220 240 H780 L720 320 Z" fill={topGrey} />
        <path d="M720 320 L780 240 V640 L720 720 Z" fill={sideGrey} />
        <rect x={160} y={320} width={560} height={400} rx={24} fill={grey} />
        <rect x={190} y={350} width={500} height={90} rx={14} fill={white} />
        <text
          x={440}
          y={414}
          textAnchor="middle"
          fontFamily="JetBrains Mono"
          style={monoStyle}
          fontSize={56}
        >
          cardNotice
        </text>
        <text x={200} y={560} fontFamily="JetBrains Mono" style={monoStyle} fontSize={40}>
          digital:
        </text>
        <rect x={450} y={515} width={180} height={64} rx={32} fill={digital ? blue : sideGrey} />
        <circle cx={482 + 116 * switchPosition} cy={547} r={24} fill={white} />
        <text
          x={540}
          y={630}
          textAnchor="middle"
          fontFamily="JetBrains Mono"
          style={monoStyle}
          fontSize={36}
        >
          {digital ? "true" : "false"}
        </text>
        <rect x={738} y={360} width={24} height={150} rx={12} fill={ink} />

        <text x={900} y={228} fontSize={36}>
          戻り値の型
        </text>
        <rect x={890} y={240} width={920} height={116} rx={26} fill={grey} />
        <rect x={900} y={250} width={900} height={96} rx={16} fill={white} />
        <text
          x={1350}
          y={315}
          textAnchor="middle"
          fontFamily="JetBrains Mono"
          style={monoStyle}
          fontSize={48}
          fill={violet}
          opacity={stringFade}
        >
          string
        </text>
        {/* 和文11字×48 + 引用符4字×29 + 空白2字と縦棒×29 = 731px。
            x=984.5..1715.5で左右84.5px。登場時の右移動16pxでも余白68.5pxです。 */}
        <g clipPath="url(#notice-rack-union)" opacity={union}>
          <g transform={`translate(${16 * (1 - union)} 0)`}>
            <text fontFamily="JetBrains Mono" style={monoStyle} fontSize={48} y={315}>
              <tspan x={984.5} textLength={298} lengthAdjust="spacingAndGlyphs" fill={violet}>
                {'"紙の会員証"'}
              </tspan>
              <tspan x={1311.5} textLength={29} lengthAdjust="spacingAndGlyphs" fill={ink}>
                |
              </tspan>
              <tspan x={1369.5} textLength={346} lengthAdjust="spacingAndGlyphs" fill={blue}>
                {'"電子の会員証"'}
              </tspan>
            </text>
          </g>
        </g>

        {/* 奥板→札→手前の縁の順。収まった札の下端700pxは縁の裏に隠れます。 */}
        <g opacity={stringFade}>
          <rect x={900} y={540} width={900} height={170} rx={16} fill={topGrey} />
          <g clipPath="url(#notice-rack-output)">
            <g transform={cardPosition(0, 1130)}>
              <Notice value="電子の会員証" color={blue} />
            </g>
            <g transform={cardPosition(1, 1570)}>
              <Notice value="会員カード" color={ink} />
            </g>
          </g>
          <rect x={900} y={690} width={900} height={50} rx={12} fill={grey} />
          <text
            x={1350}
            y={800}
            textAnchor="middle"
            fontFamily="JetBrains Mono"
            style={monoStyle}
            fontSize={40}
            fill={violet}
          >
            string
          </text>
        </g>

        <g
          opacity={leftRack}
          transform={`${enterTransform(1120, 640, leftRack)} translate(-1120 -640)`}
        >
          <rect x={910} y={540} width={420} height={170} rx={16} fill={topGrey} />
          <text
            x={1120}
            y={800}
            textAnchor="middle"
            fontFamily="JetBrains Mono"
            style={monoStyle}
            fontSize={40}
            textLength={248}
            lengthAdjust="spacingAndGlyphs"
            fill={violet}
          >
            {'"紙の会員証"'}
          </text>
        </g>
        <g
          opacity={rightRack}
          transform={`${enterTransform(1580, 640, rightRack)} translate(-1580 -640)`}
        >
          <rect x={1370} y={540} width={420} height={170} rx={16} fill={topGrey} />
          <text
            x={1580}
            y={800}
            textAnchor="middle"
            fontFamily="JetBrains Mono"
            style={monoStyle}
            fontSize={40}
            textLength={288}
            lengthAdjust="spacingAndGlyphs"
            fill={blue}
          >
            {'"電子の会員証"'}
          </text>
        </g>
        <g clipPath="url(#notice-rack-output)">
          <g transform={cardPosition(3, 1580)}>
            <Notice value="電子の会員証" color={blue} />
          </g>
          <g transform={cardPosition(4, 1120)}>
            <Notice value="紙の会員証" color={violet} />
          </g>
          <g opacity={rejectedFade} transform={`translate(${rejectedX} 435)`}>
            <Notice value="会員カード" color={ink} />
          </g>
        </g>
        <g
          opacity={leftRack}
          transform={`${enterTransform(1120, 640, leftRack)} translate(-1120 -640)`}
        >
          <rect x={910} y={690} width={420} height={50} rx={12} fill={grey} />
        </g>
        <g
          opacity={rightRack}
          transform={`${enterTransform(1580, 640, rightRack)} translate(-1580 -640)`}
        >
          <rect x={1370} y={690} width={420} height={50} rx={12} fill={grey} />
        </g>

        <g opacity={rejected * rejectedFade} transform={enterTransform(1640, 420, rejected)}>
          <path d="M-30 -30 L30 30 M30 -30 L-30 30" fill="none" stroke={pink} strokeWidth={8} />
          {/* 説明はx=1540..1820。止まった札の右端1530と重ねません。 */}
          <text x={40} y={92} textAnchor="middle" fontSize={40}>
            合う場所がない
          </text>
        </g>
        <g opacity={oneValue}>
          <rect
            x={900}
            y={530}
            width={900}
            height={220}
            rx={20}
            fill="none"
            stroke={pink}
            strokeWidth={4}
          />
          <g transform={enterTransform(1350, 880, oneValue)}>
            <text textAnchor="middle" fontSize={44}>
              並べた値のどれか一つ
            </text>
          </g>
        </g>
      </g>
    </svg>
  );
}
