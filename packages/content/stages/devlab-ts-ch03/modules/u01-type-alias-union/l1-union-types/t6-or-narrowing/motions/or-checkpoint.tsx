// 通常の文だけを数えます。term・dialog は共通処理が表示します。
// 0: 本の札、左の係、「または」、右の係、二つの受け皿を出します。
// 1: 未調査の札を左へ運び、比較の結果 true を出します。
// 2: 右を薄くして「調べない」を出し、未調査を上の候補の台へ運びます。
// 3: 右を元に戻し、140を左へ運んで結果 false を出します。
// 4: 左の結果を消し、140を右へ運んで「数値だけ」を出します。
// 5: 右で false を出してから説明を消し、140を下の台へ運びます。未調査は残します。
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

export default function OrCheckpoint({ beats }: MotionProps) {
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
  const left = enter(0, 0.1);
  const or = enter(0, 0.2);
  const right = enter(0, 0.3);
  const trays = enter(0, 0.4);
  const skip = progress(2, 0, 0.25) * (1 - progress(3, 0, 0.2));
  const leftTrue = enter(1, 1.1) * (1 - progress(3, 0, 0.2));
  const leftFalse = enter(3, 1.1) * (1 - progress(4, 0, 0.2));
  const rightFalse = enter(5, 0.05) * (1 - progress(5, 0.7, 0.9));
  const numberOnly = enter(4, 1.05) * (1 - progress(5, 0.7, 0.9));
  const unknownX = 200 + 470 * progress(1, 0.3, 1) + 1060 * progress(2, 0.65, 1.75);
  const unknownY = 330 + 70 * progress(1, 0, 0.25) - 265 * progress(2, 0.25, 0.6);
  const numberX =
    200 + 470 * progress(3, 0.45, 1.05) + 650 * progress(4, 0.25, 1) + 410 * progress(5, 0.95, 1.5);
  // 上の台を50px上げ、係を100px下げて、y=310..490に札が通る隙間を作ります。
  // 比較中も中心y=400にそろえ、右へ抜けてから下の受け皿へ下ろします。
  const numberY = 640 - 240 * progress(3, 0, 0.4) + 335 * progress(5, 1.55, 2.1);

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      <g opacity={left} transform={`${enterTransform(670, 650, left)} translate(-670 -650)`}>
        <path d="M420 560 L470 500 H970 L920 560 Z" fill={topGrey} />
        <path d="M920 560 L970 500 V720 L920 780 Z" fill={sideGrey} />
        <rect x={420} y={560} width={500} height={220} rx={24} fill={grey} />
        <rect x={450} y={600} width={440} height={80} rx={14} fill={white} />
        {/* 半角12字×22.8+和文3字×38=387.6px。左右26.2px。 */}
        <text y={653} fontFamily="JetBrains Mono, Noto Sans JP" style={monoStyle} fontSize={38}>
          <tspan x={476.2} textLength={114} lengthAdjust="spacingAndGlyphs">
            pages
          </tspan>
          <tspan x={613} textLength={68.4} lengthAdjust="spacingAndGlyphs">
            ===
          </tspan>
          <tspan x={704.2} textLength={159.6} lengthAdjust="spacingAndGlyphs" fill={violet}>
            {'"未調査"'}
          </tspan>
        </text>
        <text
          x={670}
          y={750}
          textAnchor="middle"
          fontFamily="JetBrains Mono"
          style={monoStyle}
          fontSize={44}
          fill={blue}
          opacity={leftTrue}
        >
          true
        </text>
        <text
          x={670}
          y={750}
          textAnchor="middle"
          fontFamily="JetBrains Mono"
          style={monoStyle}
          fontSize={44}
          opacity={leftFalse}
        >
          false
        </text>
      </g>
      <g opacity={or} transform={enterTransform(1046, 670, or)}>
        <text textAnchor="middle" fontSize={44}>
          または
        </text>
      </g>
      <g opacity={right} transform={`${enterTransform(1320, 650, right)} translate(-1320 -650)`}>
        <g opacity={1 - 0.65 * skip}>
          {/* 左端を20px右へ、幅を20px縮め「または」と側面の隙間を確保します。 */}
          <path d="M1120 560 L1170 500 H1570 L1520 560 Z" fill={topGrey} />
          <path d="M1520 560 L1570 500 V720 L1520 780 Z" fill={sideGrey} />
          <rect x={1120} y={560} width={400} height={220} rx={24} fill={grey} />
          <rect x={1150} y={600} width={340} height={80} rx={14} fill={white} />
          {/* 12字×24=288px。左右26px。 */}
          <text y={653} fontFamily="JetBrains Mono" style={monoStyle} fontSize={40}>
            <tspan x={1176} textLength={120} lengthAdjust="spacingAndGlyphs">
              pages
            </tspan>
            <tspan x={1320} textLength={48} lengthAdjust="spacingAndGlyphs">
              {"<="}
            </tspan>
            <tspan x={1392} textLength={72} lengthAdjust="spacingAndGlyphs" fill={blue}>
              100
            </tspan>
          </text>
        </g>
        <text x={1320} y={750} textAnchor="middle" fontSize={40} opacity={skip}>
          調べない
        </text>
        <text
          x={1320}
          y={750}
          textAnchor="middle"
          fontFamily="JetBrains Mono"
          style={monoStyle}
          fontSize={44}
          opacity={rightFalse}
        >
          false
        </text>
      </g>
      <g opacity={trays} transform={`${enterTransform(1730, 155, trays)} translate(-1730 -155)`}>
        <rect x={1580} y={55} width={300} height={200} rx={16} fill={topGrey} />
        <text x={1730} y={315} textAnchor="middle" fontSize={36}>
          候補
        </text>
      </g>
      <g opacity={trays} transform={`${enterTransform(1730, 755, trays)} translate(-1730 -755)`}>
        <rect x={1580} y={655} width={300} height={200} rx={16} fill={topGrey} />
        <text x={1730} y={915} textAnchor="middle" fontSize={36}>
          候補にしない
        </text>
      </g>
      <g opacity={cards} transform={enterTransform(unknownX, unknownY, cards)}>
        <PageCard value={'"未調査"'} color={violet} />
      </g>
      <g opacity={cards} transform={enterTransform(numberX, numberY, cards)}>
        <PageCard value="140" color={blue} />
      </g>
      <g opacity={trays} transform={`${enterTransform(1730, 155, trays)} translate(-1730 -155)`}>
        <rect x={1580} y={205} width={300} height={50} rx={12} fill={grey} />
      </g>
      <g opacity={trays} transform={`${enterTransform(1730, 755, trays)} translate(-1730 -755)`}>
        <rect x={1580} y={805} width={300} height={50} rx={12} fill={grey} />
      </g>
      <g opacity={numberOnly} transform={enterTransform(1320, 280, numberOnly)}>
        <circle cx={-108} cy={-14} r={10} fill={blue} />
        <text textAnchor="middle" fontSize={40}>
          数値だけ
        </text>
      </g>
    </svg>
  );
}
