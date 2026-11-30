// 通常の文だけを数えます。term・dialog は共通処理が表示します。
// 0: 二枚の本の札、比べる台、返す受け皿、文を作る機械を出します。
// 1: 未調査の札を台へ運び、比較する値を囲んで「等しい」を出します。
// 2: 枠と結果を消し、未調査の札を持ち上げて右上の受け皿へ返します。
// 3: 96の札を台へ運び、比較する値を囲んで「等しくない」を出します。
// 4: 96を台の右へ運んでから入口の高さへ下ろし、「数値だけ」を出します。
// 5: 96を横の口へ差し込み、下から「96ページ」の紙を出します。未調査は残します。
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

function PageCard({ value, color }: { value: string; color: string }) {
  const unknown = value === '"未調査"';
  return (
    <g>
      <rect x={-130} y={-90} width={260} height={180} rx={24} fill={color} />
      <rect x={-104} y={-68} width={36} height={44} rx={6} fill={white} />
      <rect x={-112} y={-68} width={4} height={44} rx={2} fill={white} />
      <text x={20} y={-30} textAnchor="middle" fontSize={36} fill={white}>
        ページ数
      </text>
      {/* 未調査は3字×48+引用符2字×28.8=201.6px。札の左右は29.2px。 */}
      <text
        y={58}
        textAnchor="middle"
        fontFamily="JetBrains Mono, Noto Sans JP"
        style={monoStyle}
        fontSize={unknown ? 48 : 64}
        textLength={unknown ? 201.6 : value.length * 38.4}
        lengthAdjust="spacingAndGlyphs"
        fill={white}
      >
        {value}
      </text>
    </g>
  );
}

function PageReceipt() {
  return (
    <g>
      <path
        d="M-170 -75 H146 L170 -51 V75 L136 65 L102 75 L68 65 L34 75 L0 65 L-34 75 L-68 65 L-102 75 L-136 65 L-170 75 Z"
        fill={grey}
      />
      <path d="M146 -75 V-51 H170 Z" fill={white} />
      <text
        y={23}
        textAnchor="middle"
        fontFamily="JetBrains Mono, Noto Sans JP"
        style={monoStyle}
        fontSize={64}
        textLength={268.8}
        lengthAdjust="spacingAndGlyphs"
        fill={blue}
      >
        96ページ
      </text>
    </g>
  );
}

export default function PageCheck({ beats }: MotionProps) {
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

  const cards = enter(0);
  const bench = enter(0, 0.15);
  const tray = enter(0, 0.25);
  const machine = enter(0, 0.35);
  const equal = enter(1, 1.1) * (1 - progress(2, 0, 0.2));
  const unequal = enter(3, 1.1) * (1 - progress(4, 0, 0.2));
  // 札をまず持ち上げます。水平移動中の下端390pxは台の上面400pxより上です。
  const unknownX = 240 + 500 * progress(1, 0.3, 1) + 830 * progress(2, 0.5, 1.5);
  const unknownY = 330 - 30 * progress(1, 0, 0.25) - 85 * progress(2, 0.2, 0.5);
  const numberX =
    240 +
    500 * progress(3, 0.45, 1.05) +
    450 * progress(4, 0.2, 0.85) +
    300 * progress(5, 0.1, 0.85);
  const numberY = 640 - 340 * progress(3, 0, 0.4) + 335 * progress(4, 0.9, 1.6);
  const numberOnly = enter(4, 1.65);
  const printed = progress(5, 0.95, 1.8);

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
        <clipPath id="page-check-input">
          <rect x={40} y={40} width={1305} height={890} />
        </clipPath>
        <clipPath id="page-check-output">
          <rect x={1400} y={742} width={340} height={188} />
        </clipPath>
      </defs>
      <g opacity={bench} transform={`${enterTransform(740, 540, bench)} translate(-740 -540)`}>
        <path d="M480 460 L530 400 H1050 L1000 460 Z" fill={topGrey} />
        <path d="M1000 460 L1050 400 V620 L1000 680 Z" fill={sideGrey} />
        <rect x={480} y={460} width={520} height={220} rx={24} fill={grey} />
        <rect x={510} y={500} width={460} height={80} rx={14} fill={white} />
        {/* 半角12字×24+和文3字×40=408px。44pxから40pxにして左右26px。 */}
        <text y={553} fontFamily="JetBrains Mono, Noto Sans JP" style={monoStyle} fontSize={40}>
          <tspan x={536} textLength={120} lengthAdjust="spacingAndGlyphs">
            pages
          </tspan>
          <tspan x={680} textLength={72} lengthAdjust="spacingAndGlyphs">
            ===
          </tspan>
          <tspan x={776} textLength={168} lengthAdjust="spacingAndGlyphs" fill={violet}>
            {'"未調査"'}
          </tspan>
        </text>
        <rect
          x={768}
          y={508}
          width={184}
          height={64}
          rx={10}
          fill="none"
          stroke={pink}
          strokeWidth={4}
          opacity={Math.max(equal, unequal)}
        />
      </g>
      <g opacity={tray} transform={`${enterTransform(1570, 235, tray)} translate(-1570 -235)`}>
        <rect x={1330} y={135} width={480} height={200} rx={16} fill={topGrey} />
        <text
          x={1570}
          y={400}
          textAnchor="middle"
          fontFamily="JetBrains Mono"
          style={monoStyle}
          fontSize={40}
          textLength={288}
          lengthAdjust="spacingAndGlyphs"
        >
          return pages
        </text>
      </g>
      <g
        opacity={machine}
        transform={`${enterTransform(1570, 620, machine)} translate(-1570 -620)`}
      >
        <path d="M1330 520 L1380 460 H1860 L1810 520 Z" fill={topGrey} />
        <path d="M1810 520 L1860 460 V690 L1810 750 Z" fill={sideGrey} />
        <rect x={1330} y={520} width={480} height={230} rx={24} fill={grey} />
        {/* 入口と名札帯の間に25px。180pxの札に合わせ入口を200pxへ広げます。 */}
        <rect x={1345} y={535} width={20} height={200} rx={10} fill={ink} />
        <rect x={1390} y={550} width={390} height={80} rx={14} fill={white} />
        <text
          x={1585}
          y={604}
          textAnchor="middle"
          fontFamily="JetBrains Mono"
          style={monoStyle}
          fontSize={40}
          textLength={240}
          lengthAdjust="spacingAndGlyphs"
        >
          toFixed(0)
        </text>
        <rect x={1395} y={726} width={350} height={16} rx={8} fill={ink} />
      </g>
      <g opacity={cards} transform={enterTransform(unknownX, unknownY, cards)}>
        <PageCard value={'"未調査"'} color={violet} />
      </g>
      <g opacity={tray} transform={`${enterTransform(1570, 235, tray)} translate(-1570 -235)`}>
        <rect x={1330} y={285} width={480} height={50} rx={12} fill={grey} />
      </g>
      <g clipPath="url(#page-check-input)">
        <g opacity={cards} transform={enterTransform(numberX, numberY, cards)}>
          <PageCard value="96" color={blue} />
        </g>
      </g>
      <text x={900} y={360} fontSize={36} fill={blue} opacity={equal}>
        等しい
      </text>
      <text x={900} y={360} fontSize={36} opacity={unequal}>
        等しくない
      </text>
      <g opacity={numberOnly} transform={enterTransform(1190, 525, numberOnly)}>
        <circle cx={-89} cy={-20} r={10} fill={blue} />
        <text x={19} textAnchor="middle" dominantBaseline="text-after-edge" fontSize={40}>
          数値だけ
        </text>
      </g>
      {/* 紙は口の下だけ表示。停止時の下端925pxは字幕より上です。 */}
      <g clipPath="url(#page-check-output)">
        <g transform={`translate(1570 ${650 + 200 * printed})`}>
          <PageReceipt />
        </g>
      </g>
    </svg>
  );
}
