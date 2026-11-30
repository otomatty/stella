// 0: 本棚・錠前付きの札・SHELVES as const の帯と、定数の型の帯を出します。
// 1: 型を書く位置の見出しと typeof の札を出し、型の帯の写しを右上へ運びます。
// 2: 写した型の帯の左上に、12px の間隔を空けて Shelves の荷札を付けます。
// 3: 実行時の見出しと受付機を出し、本の束を持ち上げて上の口へ入れます。
// 4: 受付機の排出口から、文字列 "object" の受付票を出します。
// 5: 右上の名札と型の帯、右下の受付票を、それぞれ pink の枠で囲みます。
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

const books = [
  { x: 654, width: 38, height: 230, color: blue },
  { x: 700, width: 36, height: 270, color: violet },
  { x: 746, width: 40, height: 210, color: sideGrey },
  { x: 792, width: 38, height: 300, color: blue },
  { x: 838, width: 34, height: 250, color: sideGrey },
  { x: 884, width: 40, height: 220, color: violet },
  { x: 989, width: 40, height: 280, color: violet },
  { x: 1035, width: 34, height: 220, color: sideGrey },
  { x: 1081, width: 38, height: 260, color: blue },
  { x: 1127, width: 40, height: 200, color: violet },
  { x: 1173, width: 36, height: 290, color: sideGrey },
  { x: 1219, width: 42, height: 240, color: blue },
];

function ShelfPlate({
  label,
  color,
  locked = 1,
}: {
  label: string;
  color: string;
  locked?: number;
}) {
  return (
    <g>
      <rect x={-130} y={-50} width={260} height={100} rx={18} fill={color} />
      <g opacity={locked} transform={enterTransform(-82, 0, locked)}>
        <path
          d="M-18 -4 V-18 A18 18 0 0 1 18 -18 V-4 H10 V-18 A10 10 0 0 0 -10 -18 V-4 Z"
          fill={white}
        />
        <rect x={-22} y={-7} width={44} height={36} rx={8} fill={white} />
      </g>
      <text
        x={20 * locked}
        dominantBaseline="central"
        textAnchor="middle"
        fontSize={56}
        fill={white}
      >
        {label}
      </text>
    </g>
  );
}

function TypeBand() {
  return (
    <g>
      <rect x={-310} y={-36} width={620} height={72} rx={18} fill={topGrey} />
      <text x={-286} dominantBaseline="central" fontSize={28}>
        型
      </text>
      {/* 型名の幅は 36 × (17 × 0.6 + 4) = 511.2px。右にも34.8pxを残します。 */}
      <text
        x={-236}
        dominantBaseline="central"
        fontFamily="JetBrains Mono, Noto Sans JP"
        fontSize={36}
        xmlSpace="preserve"
        style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
      >
        <tspan fill={violet}>readonly</tspan>
        <tspan>{" ["}</tspan>
        <tspan fill={blue}>{'"絵本"'}</tspan>
        <tspan>{", "}</tspan>
        <tspan fill={violet}>{'"図鑑"'}</tspan>
        <tspan>{"]"}</tspan>
      </text>
    </g>
  );
}

function Receipt() {
  return (
    <g>
      {/* 見本と同じ、折れた右上の角と下端の切り口を単色の面で描きます。 */}
      <path
        d="M-180 -48 H160 L180 -28 V48 L165 38 L150 48 L135 38 L120 48 L105 38 L90 48 L75 38 L60 48 L45 38 L30 48 L15 38 L0 48 L-15 38 L-30 48 L-45 38 L-60 48 L-75 38 L-90 48 L-105 38 L-120 48 L-135 38 L-150 48 L-165 38 L-180 48 Z"
        fill={grey}
      />
      <path d="M160 -48 V-28 H180 Z" fill={white} />
      <text
        dominantBaseline="central"
        textAnchor="middle"
        fontFamily="JetBrains Mono"
        fontSize={56}
        fill={violet}
        style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
      >
        {'"object"'}
      </text>
    </g>
  );
}

export default function ShelfTypeof({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  const pace = (index: number) => {
    const beat = beats[index];
    return beat ? Math.min(1, Math.max(0.001, beat.end - beat.start) / 2.2) : 1;
  };
  const progress = (index: number, start: number, end: number) =>
    interpolate(at(index), [start * pace(index), end * pace(index)], [0, 1], clamp);
  // 登場も文の長さに合わせて縮め、0.3秒相当で0.94倍から等倍にします。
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
  const typeHeading = enter(1);
  const operatorEnter = enter(1, 0.1);
  const operatorApproach = progress(1, 0.1, 0.55);
  const operatorFade = 1 - progress(1, 1.8, 2.1);
  const copyEnter = enter(1, 0.6);
  const copyTravel = progress(1, 0.6, 1.8);
  const alias = enter(2);
  const runtimeHeading = enter(3);
  const machine = enter(3, 0.15);
  const bundleEnter = enter(3, 0.4);
  const bundleLift = progress(3, 0.65, 1.05);
  const bundleAcross = progress(3, 1.05, 1.5);
  const bundleIn = progress(3, 1.5, 2.05);
  const bundleFade = 1 - progress(3, 2.05, 2.15);
  const receipt = enter(4);
  const print = progress(4, 0, 1.1);
  const highlight = enter(5);
  const operatorX = 896 + 216 * (1 - operatorApproach);
  const copyX = 490 + 930 * copyTravel;
  const copyY = 790 - 460 * copyTravel;
  const bundleX = 840 + 560 * bundleAcross;
  const bundleY = 674 - 174 * bundleLift + 284 * bundleIn;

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
      <defs>
        {/* 元の帯・本棚・typeofの札に重なる部分は隠し、帯の右上から写しを抜きます。 */}
        <clipPath id="shelf-typeof-copy">
          <rect x={800} y={0} width={1040} height={754} />
        </clipPath>
        {/* 本の束は受付機の左か、上面の口より上だけを見せます。 */}
        <clipPath id="shelf-typeof-input">
          <path
            d="M0 0 H1920 V656 H1160 V960 H0 Z M1342 550 V634 H1498 V550 Z"
            clipRule="evenodd"
          />
        </clipPath>
        <clipPath id="shelf-typeof-output">
          <rect x={1220} y={796} width={360} height={134} />
        </clipPath>
      </defs>

      <g opacity={opening} transform={`${enterTransform(490, 498, opening)} translate(-490 -498)`}>
        {/* 見本の本棚・札を0.8倍にします。本棚は x=210..770、y=370..714。 */}
        <g transform="translate(-278 106) scale(0.8)">
          <rect x={610} y={330} width={700} height={430} rx={20} fill={grey} />
          <rect x={640} y={360} width={305} height={330} rx={12} fill={topGrey} />
          <rect x={975} y={360} width={305} height={330} rx={12} fill={topGrey} />
          {books.map((book) => (
            <rect
              key={book.x}
              x={book.x}
              y={690 - book.height}
              width={book.width}
              height={book.height}
              rx={8}
              fill={book.color}
            />
          ))}
          <rect x={640} y={705} width={640} height={45} rx={12} fill={white} />
          <text
            x={960}
            y={727.5}
            fontFamily="JetBrains Mono"
            fontSize={40}
            textAnchor="middle"
            dominantBaseline="central"
            xmlSpace="preserve"
            style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
          >
            <tspan>SHELVES </tspan>
            <tspan fill={violet}>as const</tspan>
          </text>
          <g transform="translate(792 270)">
            <ShelfPlate label="絵本" color={blue} locked={1} />
          </g>
          <g transform="translate(1127 270)">
            <ShelfPlate label="図鑑" color={violet} locked={1} />
          </g>
        </g>
      </g>

      <g opacity={opening} transform={enterTransform(490, 790, opening)}>
        <TypeBand />
      </g>

      <g opacity={typeHeading} transform={enterTransform(1420, 156, typeHeading)}>
        <text dominantBaseline="central" textAnchor="middle" fontSize={36}>
          型を書く位置
        </text>
      </g>
      <g
        opacity={operatorEnter * operatorFade}
        transform={enterTransform(operatorX, 790, operatorEnter)}
      >
        <rect x={-96} y={-36} width={192} height={72} rx={18} fill={violet} />
        <text
          dominantBaseline="central"
          textAnchor="middle"
          fontFamily="JetBrains Mono"
          fontSize={36}
          fill={white}
          style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
        >
          typeof
        </text>
      </g>
      <g clipPath="url(#shelf-typeof-copy)">
        <g opacity={copyEnter} transform={enterTransform(copyX, copyY, copyEnter)}>
          <TypeBand />
        </g>
      </g>

      <g opacity={alias} transform={enterTransform(1240, 240, alias)}>
        {/* 下端282と帯の上端294との間は12px。文字の右には28pxを残します。 */}
        <rect x={-130} y={-42} width={260} height={84} rx={18} fill={blue} />
        <circle cx={-98} cy={0} r={10} fill={white} />
        <text
          x={-66}
          dominantBaseline="central"
          fontFamily="JetBrains Mono"
          fontSize={40}
          fill={white}
          style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
        >
          Shelves
        </text>
      </g>

      <g opacity={runtimeHeading} transform={enterTransform(1420, 592, runtimeHeading)}>
        <text dominantBaseline="central" textAnchor="middle" fontSize={36}>
          実行時
        </text>
      </g>
      <g
        opacity={machine}
        transform={`${enterTransform(1420, 715, machine)} translate(-1420 -715)`}
      >
        {/* 三面の箱の全体は幅520px。前面の帯は14字×40px×0.6に左右48pxの余白。 */}
        <path d="M1160 684 L1200 634 H1680 L1640 684 Z" fill={topGrey} />
        <path d="M1640 684 L1680 634 V746 L1640 796 Z" fill={sideGrey} />
        <rect x={1160} y={684} width={480} height={112} rx={18} fill={grey} />
        <rect x={1300} y={649} width={200} height={14} rx={7} fill={ink} />
        <rect x={1184} y={698} width={432} height={60} rx={12} fill={white} />
        <text
          x={1400}
          y={728}
          dominantBaseline="central"
          textAnchor="middle"
          fontFamily="JetBrains Mono"
          fontSize={40}
          style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
        >
          typeof SHELVES
        </text>
        <rect x={1200} y={770} width={400} height={26} rx={10} fill={sideGrey} />
        <rect x={1210} y={780} width={380} height={16} rx={8} fill={ink} />
        <circle cx={1220} cy={788} r={5} fill={grey} />
        <circle cx={1580} cy={788} r={5} fill={grey} />
      </g>

      <g clipPath="url(#shelf-typeof-input)">
        {/* 写した帯の下端366より下を通り、中央の見出しの周囲24pxはクリップします。 */}
        <g
          opacity={bundleEnter * bundleFade}
          transform={enterTransform(bundleX, bundleY, bundleEnter)}
        >
          <rect x={-44} y={-90} width={24} height={90} rx={6} fill={blue} />
          <rect x={-12} y={-112} width={24} height={112} rx={6} fill={violet} />
          <rect x={20} y={-78} width={24} height={78} rx={6} fill={sideGrey} />
        </g>
      </g>
      <g clipPath="url(#shelf-typeof-output)">
        <g opacity={receipt} transform={enterTransform(1400, 748 + 116 * print, receipt)}>
          <Receipt />
        </g>
      </g>

      <g opacity={highlight} transform={enterTransform(1420, 280, highlight)}>
        <rect
          x={-340}
          y={-94}
          width={680}
          height={204}
          rx={24}
          fill="none"
          stroke={pink}
          strokeWidth={4}
        />
      </g>
      <g opacity={highlight} transform={enterTransform(1400, 864, highlight)}>
        <rect
          x={-200}
          y={-64}
          width={400}
          height={128}
          rx={20}
          fill="none"
          stroke={pink}
          strokeWidth={4}
        />
      </g>
    </svg>
  );
}
