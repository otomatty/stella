// 0: 本棚の一段に2冊の本と空き、下の string の札3枚、上の配列型を出す。
// 1: 上の readonly string[] と下の string の札をピンクの枠で囲む。
// 2: 枠を外し、二番目の空きの上にピンクの✕と「入らない」を出す。
// 3: ✕と説明を消し、下の札を広げて (string | undefined) に替え、丸かっこをピンクにする。
// 4: 上を readonly (string | undefined)[] に替え、[] と下の3枚を囲む角かっこをピンクにする。
// 5: どの場所にも文字列か undefined が入ることを、上の青い✓3つで示す。
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const blue = "#2563EB";
const violet = "#8330C7";
const grey = "#DDDDE2";
const topGrey = "#EEEEF1";
const sideGrey = "#B8B8C2";
const ink = "#0E0E10";
const white = "#FFFFFF";
const pink = "#E62F9A";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const monoStyle = {
  fontVariantLigatures: "none",
  fontFeatureSettings: '"liga" 0, "calt" 0',
} as const;
const enterTransform = (x: number, y: number, amount: number) =>
  `translate(${x} ${y}) scale(${0.94 + 0.06 * amount})`;
const places = [440, 960, 1480] as const;

function Book({ title }: { title: string }) {
  return (
    <g>
      <rect x={-110} y={-150} width={220} height={300} rx={12} fill={violet} />
      {/* 題名は3字×48px=144px。表紙の左右に38px残します。 */}
      <text y={18} textAnchor="middle" fontSize={48} fill={white}>
        {title}
      </text>
    </g>
  );
}

function PlaceType({
  width,
  stringOpacity,
  union,
}: {
  width: number;
  stringOpacity: number;
  union: number;
}) {
  return (
    <g>
      <rect x={-width / 2} y={-42} width={width} height={84} rx={16} fill={grey} />
      <g fontFamily="JetBrains Mono" fontSize={32} style={monoStyle}>
        <text y={12} textAnchor="middle" opacity={stringOpacity}>
          string
        </text>
        {/* 20字×32px×0.6=384px。幅448pxの札に左右32pxの余白。 */}
        <g opacity={union} transform={enterTransform(0, 0, union)}>
          <text y={12} textAnchor="middle" xmlSpace="preserve">
            <tspan fill={pink}>(</tspan>
            <tspan>string | undefined</tspan>
            <tspan fill={pink}>)</tspan>
          </text>
        </g>
      </g>
    </g>
  );
}

export default function CatalogShelf({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  // 前の motion と同じく、短い文では登場・移動の時間をまとめて縮めます。
  const pace = (index: number) => {
    const beat = beats[index];
    if (!beat) return 1;
    const next = beats[index + 1]?.start ?? beat.end;
    return Math.min(1, Math.max(0.001, Math.min(beat.end, next) - beat.start) / 2.2);
  };
  const progress = (index: number, start: number, end: number) =>
    interpolate(at(index), [start * pace(index), end * pace(index)], [0, 1], clamp);
  const enter = (index: number, delay = 0) => {
    const elapsed = at(index) / pace(index) - delay;
    if (elapsed < 0) return 0;
    if (elapsed >= 0.6) return 1;
    return Math.min(
      1,
      spring({
        frame: elapsed * fps,
        fps,
        config: { damping: 24, overshootClamping: true },
      }),
    );
  };

  const opening = enter(0);
  const highlight = enter(1) * (1 - progress(2, 0, 0.15));
  const rejected = enter(2, 0.2) * (1 - progress(3, 0, 0.15));
  const placeWidth = interpolate(progress(3, 0, 0.45), [0, 1], [200, 448]);
  const stringOpacity = 1 - progress(3, 0, 0.18);
  // 札が広がり終わってから、長い文字を出します。
  const union = enter(3, 0.5);
  const oldArrayOpacity = 1 - progress(4, 0, 0.18);
  const arrayType = enter(4, 0.25);
  const brackets = enter(4, 0.25);
  const accepted = enter(5);

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      <g opacity={opening} transform={`${enterTransform(960, 480, opening)} translate(-960 -480)`}>
        {/* 上の札は最初から1120px。長い型も31字×44px×0.6=818.4pxに収まります。 */}
        <rect x={400} y={100} width={1120} height={112} rx={18} fill={grey} />
        <g fontFamily="JetBrains Mono" fontSize={44} style={monoStyle}>
          <text x={440} y={170} opacity={oldArrayOpacity}>
            readonly string[]
          </text>
          <g opacity={arrayType} transform={enterTransform(440, 170, arrayType)}>
            <text xmlSpace="preserve">
              <tspan>{"readonly (string | undefined)"}</tspan>
              <tspan fill={pink}>[]</tspan>
            </text>
          </g>
        </g>

        {/* 背板や床は描かず、棚板と左右の側板だけにします。本の下端は棚板に接します。 */}
        <rect x={180} y={410} width={28} height={310} rx={6} fill={topGrey} />
        <rect x={1712} y={410} width={28} height={310} rx={6} fill={topGrey} />
        <rect x={180} y={720} width={1560} height={28} rx={6} fill={sideGrey} />
        <g transform="translate(440 570)">
          <Book title="海の本" />
        </g>
        <g transform="translate(1480 570)">
          <Book title="森の本" />
        </g>
        {/* 9字×36px×0.6=194.4px。空きの幅は260pxとして左右32.8pxを空けます。 */}
        <rect x={830} y={420} width={260} height={300} rx={12} fill={topGrey} />
        <text
          x={960}
          y={583}
          textAnchor="middle"
          fontFamily="JetBrains Mono"
          fontSize={36}
          style={monoStyle}
        >
          undefined
        </text>

        {/* 中心は520px間隔。札を448pxへ広げても、隣との隙間は72px残ります。 */}
        {places.map((x) => (
          <g key={x} transform={`translate(${x} 832)`}>
            <PlaceType width={placeWidth} stringOpacity={stringOpacity} union={union} />
          </g>
        ))}

        <g
          opacity={highlight}
          transform={`${enterTransform(960, 156, highlight)} translate(-960 -156)`}
        >
          <rect
            x={390}
            y={90}
            width={1140}
            height={132}
            rx={24}
            fill="none"
            stroke={pink}
            strokeWidth={4}
          />
        </g>
        {places.map((x) => (
          <g key={x} opacity={highlight} transform={enterTransform(x, 832, highlight)}>
            <rect
              x={-110}
              y={-52}
              width={220}
              height={104}
              rx={22}
              fill="none"
              stroke={pink}
              strokeWidth={4}
            />
          </g>
        ))}

        {/* 上の札の下端212pxと本の上端420pxの間、中心316pxに印を置きます。 */}
        <g opacity={rejected} transform={enterTransform(960, 294, rejected)}>
          <path d="M-20 -20 L20 20 M20 -20 L-20 20" fill="none" stroke={pink} strokeWidth={8} />
          <text y={60} textAnchor="middle" fontSize={36}>
            入らない
          </text>
        </g>

        {/* 棚板の下で3枚の札をひと組の [ ] で囲みます。線の下端も913pxまで。 */}
        <g
          opacity={brackets}
          transform={`${enterTransform(960, 840, brackets)} translate(-960 -840)`}
        >
          <path
            d="M236 770 H188 V910 H236 M1684 770 H1732 V910 H1684"
            fill="none"
            stroke={pink}
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {places.map((x) => (
          <g key={x} opacity={accepted} transform={enterTransform(x, 316, accepted)}>
            <path
              d="M-26 0 L-7 19 L28 -23"
              fill="none"
              stroke={blue}
              strokeWidth={8}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        ))}
      </g>
    </svg>
  );
}
