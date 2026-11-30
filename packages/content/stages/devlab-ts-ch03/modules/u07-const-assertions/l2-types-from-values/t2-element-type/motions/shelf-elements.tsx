// 0: 錠前付きの本棚と、二つの区画に分かれた型の帯、番号0・1を出します。
// 1: [0]の札で番号0を指し、区画0の写しを帯の右端から水平に運びます。
// 2: 札を[number]へ広げ、二つの三角で番号0・1を指します。
// 3: 区画1の写しを先の写しより上の経路で右へ運び、縦棒を挟んで一列に並べます。
// 4: 帯の左上にShelfの荷札を付け、荷札と帯をpinkの枠で囲みます。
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

function ShelfPlate({ label, color }: { label: string; color: string }) {
  return (
    <g>
      <rect x={-130} y={-50} width={260} height={100} rx={18} fill={color} />
      <g transform="translate(-82 0)">
        <path
          d="M-18 -4 V-18 A18 18 0 0 1 18 -18 V-4 H10 V-18 A10 10 0 0 0 -10 -18 V-4 Z"
          fill={white}
        />
        <rect x={-22} y={-7} width={44} height={36} rx={8} fill={white} />
      </g>
      <text x={20} dominantBaseline="central" textAnchor="middle" fontSize={56} fill={white}>
        {label}
      </text>
    </g>
  );
}

function ElementCard({
  label,
  color,
  copied = false,
}: {
  label: string;
  color: string;
  copied?: boolean;
}) {
  return (
    <g>
      <rect x={-100} y={-48} width={200} height={96} rx={18} fill={copied ? topGrey : white} />
      {/* 44 × (2 + 2 × 0.6) = 140.8px。左右に29.6pxを残します。 */}
      <text
        dominantBaseline="central"
        textAnchor="middle"
        fontFamily="JetBrains Mono, Noto Sans JP"
        fontSize={44}
        fill={color}
        style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
      >
        {`"${label}"`}
      </text>
    </g>
  );
}

export default function ShelfElements({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  const pace = (index: number) => {
    const beat = beats[index];
    return beat ? Math.min(1, Math.max(0.001, beat.end - beat.start) / 2.2) : 1;
  };
  const progress = (index: number, start: number, end: number) =>
    interpolate(at(index), [start * pace(index), end * pace(index)], [0, 1], clamp);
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
  const selector = enter(1);
  const expand = progress(2, 0, 0.5);
  const allIndices = at(2) >= 0;
  const destination = enter(1, 0.15);
  const first = enter(1, 0.35);
  const firstAcross = progress(1, 0.35, 1.85);
  const second = enter(3, 0.15);
  const secondLift = progress(3, 0.15, 0.65);
  const secondAcross = progress(3, 0.65, 1.35);
  const secondDown = progress(3, 1.35, 1.75);
  const union = enter(3, 1.8);
  const alias = enter(4);
  const highlight = enter(4, 0.6);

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
        {/* 元の区画を残し、写しは左の帯の右端から見せます。本棚と番号の上は通りません。 */}
        <clipPath id="shelf-elements-copies">
          <rect x={900} y={0} width={1020} height={960} />
        </clipPath>
      </defs>

      <g
        opacity={opening}
        transform={`${enterTransform(510, 261.2, opening)} translate(-510 -261.2)`}
      >
        {/* 7-2-1の本棚を0.56倍。札を含めx=314..706、y=110..412.4です。 */}
        <g transform="translate(-27.6 -13.2) scale(0.56)">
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
            <ShelfPlate label="絵本" color={blue} />
          </g>
          <g transform="translate(1127 270)">
            <ShelfPlate label="図鑑" color={violet} />
          </g>
        </g>
      </g>

      <g opacity={opening} transform={`${enterTransform(510, 540, opening)} translate(-510 -540)`}>
        <rect x={120} y={460} width={780} height={160} rx={24} fill={topGrey} />
        <g
          fontFamily="JetBrains Mono"
          fontSize={36}
          dominantBaseline="central"
          style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
        >
          <text x={144} y={540} xmlSpace="preserve">
            <tspan fill={violet}>readonly</tspan>
            <tspan>{" ["}</tspan>
          </text>
          <text x={605} y={540} textAnchor="middle">
            ,
          </text>
          <text x={850} y={540}>
            ]
          </text>
          <text x={480} y={660} textAnchor="middle">
            0
          </text>
          <text x={730} y={660} textAnchor="middle">
            1
          </text>
        </g>
        <g transform="translate(480 540)">
          <ElementCard label="絵本" color={blue} />
        </g>
        <g transform="translate(730 540)">
          <ElementCard label="図鑑" color={violet} />
        </g>
      </g>

      <g
        opacity={selector}
        transform={`${enterTransform(480, 736, selector)} translate(-480 -736)`}
      >
        <rect x={398} y={702} width={164 + 250 * expand} height={68} rx={18} fill={violet} />
        <path d="M468 702 L480 690 L492 702 Z" fill={violet} />
        <path d="M718 702 L730 690 L742 702 Z" fill={violet} opacity={expand} />
        <text
          x={480 + 125 * expand}
          y={736}
          dominantBaseline="central"
          textAnchor="middle"
          fontFamily="JetBrains Mono"
          fontSize={allIndices ? 24 + 20 * expand : 44}
          fill={white}
          style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
        >
          {allIndices ? "[number]" : "[0]"}
        </text>
      </g>

      <g opacity={destination} transform={enterTransform(1450, 540, destination)}>
        <rect x={-330} y={-60} width={660} height={120} rx={24} fill={grey} />
      </g>
      <g clipPath="url(#shelf-elements-copies)">
        <g opacity={first} transform={enterTransform(480 + 820 * firstAcross, 540, first)}>
          <ElementCard label="絵本" color={blue} copied />
        </g>
        <g
          opacity={second}
          transform={enterTransform(
            730 + 870 * secondAcross,
            540 - 120 * secondLift + 120 * secondDown,
            second,
          )}
        >
          <ElementCard label="図鑑" color={violet} copied />
        </g>
      </g>
      <g opacity={union} transform={enterTransform(1450, 540, union)}>
        <text
          dominantBaseline="central"
          textAnchor="middle"
          fontFamily="JetBrains Mono"
          fontSize={44}
          style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
        >
          |
        </text>
      </g>
      <g opacity={alias} transform={enterTransform(1250, 426, alias)}>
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
          Shelf
        </text>
      </g>
      <g opacity={highlight} transform={enterTransform(1450, 492, highlight)}>
        <rect
          x={-354}
          y={-132}
          width={708}
          height={264}
          rx={24}
          fill="none"
          stroke={pink}
          strokeWidth={4}
        />
      </g>
    </svg>
  );
}
