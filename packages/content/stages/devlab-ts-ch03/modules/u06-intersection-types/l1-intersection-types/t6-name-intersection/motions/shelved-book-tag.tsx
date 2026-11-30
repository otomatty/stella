// 0: 本と機械、左右の長い条件の帯を順に出し、帯をそれぞれマゼンタの枠で囲む。
// 1: 枠を消し、上中央の長い帯を青い ShelvedBook の名札へ縮め、左に type を添える。
// 2: 左右の帯を消し、中央から二枚の名札を口の上へ移す。上の名札と type は残す。
// 3: 右の名札の下へ元の条件の帯を開き、名札と条件を一つの枠で囲む。
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const blue = "#2563EB";
const violet = "#8330C7";
const grey = "#DDDDE2";
const lightGrey = "#EEEEF1";
const darkGrey = "#B8B8C2";
const ink = "#0E0E10";
const white = "#FFFFFF";
const pink = "#E62F9A";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const monoStyle = { fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' };
const enterTransform = (x: number, y: number, amount: number) =>
  `translate(${x} ${y}) scale(${0.94 + 0.06 * amount})`;
const condition = "Titled & Shelved & { pages: number }";
const conditionFontSize = 28;
// JetBrains Mono の等幅は1文字0.6em。左右に32pxずつ確保します。
const conditionTextWidth = condition.length * conditionFontSize * 0.6;
const bandWidth = conditionTextWidth + 64;
const framePadding = 22;
const tagWidth = 380;
const ports = [
  { x: 620, label: "引数" },
  { x: 1380, label: "戻り値" },
] as const;

function ConditionBand() {
  return (
    <g fontFamily="JetBrains Mono" style={monoStyle}>
      <rect x={-bandWidth / 2} width={bandWidth} height={80} rx={16} fill={lightGrey} />
      <text
        y={50}
        textAnchor="middle"
        fontSize={conditionFontSize}
        textLength={conditionTextWidth}
        lengthAdjust="spacingAndGlyphs"
      >
        {condition}
      </text>
    </g>
  );
}

function NameTag() {
  return (
    <g fontFamily="JetBrains Mono" style={monoStyle}>
      <rect x={-tagWidth / 2} width={tagWidth} height={90} rx={18} fill={blue} />
      <text y={62} textAnchor="middle" fontSize={48} fill={white}>
        ShelvedBook
      </text>
    </g>
  );
}

function Book() {
  return (
    <g transform="translate(90 450) scale(0.6) translate(-260 -170)">
      <path d="M288 170 H416 V830 H288 Q260 830 260 802 V198 Q260 170 288 170" fill={violet} />
      <path d="M416 170 H832 Q860 170 860 198 V802 Q860 830 832 830 H416 Z" fill={blue} />
      <text x={638} y={350} textAnchor="middle" fontSize={64} fill={white}>
        海の図鑑
      </text>
      <rect x={265} y={640} width={146} height={108} rx={12} fill={white} />
      <text
        x={338}
        y={706}
        textAnchor="middle"
        fontSize={36}
        fontFamily="JetBrains Mono"
        style={monoStyle}
      >
        A-3
      </text>
      <rect x={736} y={390} width={8} height={218} rx={4} fill={darkGrey} />
      <rect x={650} y={600} width={180} height={170} rx={20} fill={grey} />
      <text
        x={740}
        y={672}
        textAnchor="middle"
        fontSize={48}
        fontFamily="JetBrains Mono"
        style={monoStyle}
      >
        240
      </text>
      <text x={740} y={728} textAnchor="middle" fontSize={28}>
        ページ
      </text>
    </g>
  );
}

export default function ShelvedBookTag({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  // 最長1.2秒の動きを各文の90%以内に収め、次の文まで余白を残します。
  const pace = (index: number) => {
    const beat = beats[index];
    if (!beat) return 1;
    const end = Math.min(beat.end, beats[index + 1]?.start ?? beat.end);
    return Math.min(1, (Math.max(0.001, end - beat.start) * 0.9) / 1.2);
  };
  const progress = (index: number, start: number, end: number) =>
    interpolate(at(index), [start * pace(index), end * pace(index)], [0, 1], clamp);
  const enter = (index: number, delay = 0) => {
    const elapsed = at(index) / pace(index) - delay;
    if (elapsed <= 0) return 0;
    if (elapsed >= 0.35) return 1;
    return Math.min(
      1,
      spring({
        frame: elapsed * fps,
        fps,
        durationInFrames: Math.max(1, Math.round(0.35 * fps)),
        config: { damping: 24, overshootClamping: true },
      }),
    );
  };

  const opening = enter(0);
  const firstFrames = enter(0, 0.85) * (1 - progress(1, 0, 0.15));
  const topShown = enter(1);
  const naming = progress(1, 0.35, 1.15);
  const longTextFade = 1 - progress(1, 0.15, 0.35);
  const shortTextShown = enter(1, 0.8);
  const bandFade = 1 - progress(2, 0, 0.2);
  const travel = progress(2, 0.2, 1.15);
  // 二枚の間と上の名札に余白ができた地点から見せ、移動中も札を重ねません。
  const copiesShown = enter(2, 0.8);
  const reveal = progress(3, 0, 0.8);
  const lift = progress(3, 0, 0.2);
  const rightBottom = 350 - 30 * lift;
  const finalFrame = enter(3, 0.8);
  const topWidth = interpolate(naming, [0, 1], [bandWidth, tagWidth]);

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
        <clipPath id="shelved-book-tag-unfold">
          <rect x={1380 - bandWidth / 2} y={rightBottom} width={bandWidth} height={80 * reveal} />
        </clipPath>
      </defs>

      {/* 本はx=90..450、y=450..846。登場後は位置も内容も変えません。 */}
      <g opacity={opening} transform={`${enterTransform(270, 648, opening)} translate(-270 -648)`}>
        <Book />
      </g>
      <g
        opacity={opening}
        transform={`${enterTransform(1020, 645, opening)} translate(-1020 -645)`}
      >
        {/* 上面・側面・前面の三面。長い帯の間に91.2pxを取り、口もその真下に置きます。 */}
        <path d="M560 510 L620 430 H1520 L1460 510 Z" fill={lightGrey} />
        <path d="M1460 510 L1520 430 V780 L1460 860 Z" fill={darkGrey} />
        <rect x={560} y={510} width={900} height={350} rx={24} fill={grey} />
        <rect x={590} y={730} width={800} height={90} rx={14} fill={white} />
        <text
          x={990}
          y={793}
          textAnchor="middle"
          fontFamily="JetBrains Mono"
          style={monoStyle}
          fontSize={56}
        >
          relocateBook
        </text>
        {ports.map((port) => (
          <g key={port.label}>
            <rect x={port.x - 50} y={610} width={100} height={24} rx={12} fill={ink} />
            <text x={port.x} y={687} textAnchor="middle" fontSize={36}>
              {port.label}
            </text>
          </g>
        ))}
      </g>

      {ports.map((port, index) => {
        const shown = enter(0, 0.2 + index * 0.25);
        const bandBottom = 310 + 40 * (0.94 + 0.06 * shown);
        const connectorTop =
          bandFade > 0 ? bandBottom : index === 1 ? rightBottom + 80 * reveal : 350;
        const x = interpolate(travel, [0, 1], [1000, port.x]);
        const y = interpolate(travel, [0, 1], [60, 260]) - (index === 1 ? 30 * lift : 0);
        return (
          <g key={port.label}>
            <rect
              x={port.x - 3}
              y={connectorTop}
              width={6}
              height={610 - connectorTop}
              fill={darkGrey}
              opacity={shown * Math.max(bandFade, travel === 1 ? 1 : 0)}
            />
            <g
              opacity={shown * bandFade}
              transform={`${enterTransform(port.x, 310, shown)} translate(0 -40)`}
            >
              <ConditionBand />
            </g>
            <rect
              x={port.x - bandWidth / 2 - 10}
              y={260}
              width={bandWidth + 20}
              height={100}
              rx={24}
              fill="none"
              stroke={pink}
              strokeWidth={4}
              opacity={firstFrames}
            />
            <g opacity={copiesShown} transform={enterTransform(x, y, copiesShown)}>
              <NameTag />
            </g>
          </g>
        );
      })}

      <g opacity={topShown} transform={`${enterTransform(1000, 105, topShown)} translate(0 -45)`}>
        <rect
          x={-topWidth / 2}
          y={5 * (1 - naming)}
          width={topWidth}
          height={80 + 10 * naming}
          rx={18}
          fill={lightGrey}
        />
        {/* 色は単色の面の重ね合わせで切り替え、文字は帯が狭まる前に消します。 */}
        <rect
          x={-topWidth / 2}
          y={5 * (1 - naming)}
          width={topWidth}
          height={80 + 10 * naming}
          rx={18}
          fill={blue}
          opacity={naming}
        />
        <g fontFamily="JetBrains Mono" style={monoStyle} textAnchor="middle">
          <text
            y={55}
            fontSize={conditionFontSize}
            textLength={conditionTextWidth}
            lengthAdjust="spacingAndGlyphs"
            opacity={longTextFade}
          >
            {condition}
          </text>
          <text y={62} fontSize={48} fill={white} opacity={shortTextShown}>
            ShelvedBook
          </text>
          <text
            x={-topWidth / 2 - 40}
            y={60}
            textAnchor="end"
            fontSize={40}
            fill={violet}
            opacity={shortTextShown}
          >
            type
          </text>
        </g>
      </g>

      {/* 右の名札を30px上げ、条件の下端400pxから枠の内側まで20px空けます。 */}
      <g clipPath="url(#shelved-book-tag-unfold)">
        <g transform={`translate(1380 ${rightBottom})`}>
          <ConditionBand />
        </g>
      </g>
      <rect
        x={1380 - bandWidth / 2 - framePadding}
        y={230 - framePadding}
        width={bandWidth + 2 * framePadding}
        height={170 + 2 * framePadding}
        rx={24}
        fill="none"
        stroke={pink}
        strokeWidth={4}
        opacity={finalFrame}
      />
    </svg>
  );
}
