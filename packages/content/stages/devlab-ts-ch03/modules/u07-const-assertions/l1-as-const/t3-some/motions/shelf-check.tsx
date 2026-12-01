// 0: SHELVES と錠前つきの札を出し、===・空の結果パネル・待機中の「図鑑」とレールを続けます。
// 1: 「図鑑」を左の札の下へ動かし、止まってから左の === を ✕ に替えます。
// 2: 「図鑑」を右へ動かし、止まってから右を ○ に替え、結果に true を出します。
// 3: 比較と結果を戻し、待機位置に「雑誌」を出して、左・右の順に動かして ✕ にします。
// 4: 結果に false を出し、続けて結果パネルを pink の枠で囲みます。
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const blue = "#2563EB";
const violet = "#8330C7";
const topGrey = "#EEEEF1";
const sideGrey = "#B8B8C2";
const white = "#FFFFFF";
const ink = "#0E0E10";
const pink = "#E62F9A";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const monoStyle = { fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' };
const enterTransform = (x: number, y: number, amount: number) =>
  `translate(${x} ${y}) scale(${0.94 + 0.06 * amount})`;

function ShelfPlate({ label, color }: { label: string; color: string }) {
  return (
    <g>
      <rect x={-170} y={-60} width={340} height={120} rx={22} fill={color} />
      <g transform="translate(-112 0) scale(1.2)">
        <path d="M-14 -4 V-18 A14 14 0 0 1 14 -18 V-4" fill="none" stroke={white} strokeWidth={8} />
        <rect x={-22} y={-7} width={44} height={36} rx={8} fill={white} />
      </g>
      <text x={28} fontSize={64} fill={white}>
        {label}
      </text>
    </g>
  );
}

function Comparison({
  x,
  opening,
  result,
  matches = false,
}: {
  x: number;
  opening: number;
  result: number;
  matches?: boolean;
}) {
  return result > 0 ? (
    <g transform={enterTransform(x, 430, result)}>
      {matches ? (
        <circle r={40} fill="none" stroke={blue} strokeWidth={10} />
      ) : (
        <path d="M-40 -40 L40 40 M40 -40 L-40 40" fill="none" stroke={pink} strokeWidth={10} />
      )}
    </g>
  ) : (
    <g visibility={opening > 0 ? "visible" : "hidden"} transform={enterTransform(x, 430, opening)}>
      <text fontFamily="JetBrains Mono" fontSize={56} fill={sideGrey} style={monoStyle}>
        ===
      </text>
    </g>
  );
}

export default function ShelfCheck({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  const pace = (index: number) => {
    const beat = beats[index];
    // 雑誌の文は、登場と2回の移動・比較を3.4秒の基準から文の長さへ縮めます。
    const seconds = index === 3 ? 3.4 : 2.2;
    return beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / seconds) : 1;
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

  const heading = enter(0);
  const picture = enter(0, 0.2);
  const encyclopedia = enter(0, 0.4);
  const magazine = at(3) >= 0;
  const comparisons = magazine ? enter(3) : enter(0, 0.8);
  const panel = enter(0, 1.1);
  const rail = enter(0, 1.4);
  const ticket = magazine ? enter(3, 0.3) : enter(0, 1.4);
  const ticketX = magazine
    ? 280 + 440 * progress(3, 0.7, 1.35) + 460 * progress(3, 1.9, 2.55)
    : 280 + 440 * progress(1, 0.15, 0.8) + 460 * progress(2, 0.15, 0.8);
  const leftResult = magazine ? enter(3, 1.45) : enter(1, 0.9);
  const rightResult = magazine ? enter(3, 2.65) : enter(2, 0.9);
  const result = magazine ? enter(4) : enter(2, 1.3);
  const highlight = enter(4, 0.5);

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      textAnchor="middle"
      dominantBaseline="central"
      fill={ink}
    >
      {/* 背景の面は置かず、y=960以降は字幕用に空けます。 */}
      <g
        visibility={heading > 0 ? "visible" : "hidden"}
        transform={enterTransform(960, 130, heading)}
      >
        <text fontFamily="JetBrains Mono" fontSize={48} style={monoStyle}>
          SHELVES
        </text>
      </g>
      <g
        visibility={picture > 0 ? "visible" : "hidden"}
        transform={enterTransform(720, 250, picture)}
      >
        <ShelfPlate label="絵本" color={blue} />
      </g>
      <g
        visibility={encyclopedia > 0 ? "visible" : "hidden"}
        transform={enterTransform(1180, 250, encyclopedia)}
      >
        <ShelfPlate label="図鑑" color={violet} />
      </g>

      <Comparison x={720} opening={comparisons} result={leftResult} />
      <Comparison x={1180} opening={comparisons} result={rightResult} matches={!magazine} />

      <g visibility={rail > 0 ? "visible" : "hidden"} transform={enterTransform(730, 728, rail)}>
        <rect x={-620} y={-8} width={1240} height={16} rx={8} fill={sideGrey} />
      </g>

      <g
        visibility={ticket > 0 ? "visible" : "hidden"}
        transform={enterTransform(ticketX, 640, ticket)}
      >
        <text y={-95} fontFamily="JetBrains Mono" fontSize={40} fill={violet} style={monoStyle}>
          text
        </text>
        <rect x={-170} y={-60} width={340} height={120} rx={22} fill={topGrey} />
        <text fontSize={64}>{magazine ? "雑誌" : "図鑑"}</text>
      </g>

      <g visibility={panel > 0 ? "visible" : "hidden"} transform={enterTransform(1640, 620, panel)}>
        <rect x={-180} y={-140} width={360} height={280} rx={24} fill={topGrey} />
        <text y={-75} fontSize={40} xmlSpace="preserve">
          <tspan fontFamily="JetBrains Mono" style={monoStyle}>
            some
          </tspan>
          <tspan> の結果</tspan>
        </text>
      </g>
      <g
        visibility={result > 0 ? "visible" : "hidden"}
        transform={enterTransform(1640, 670, result)}
      >
        <text
          fontFamily="JetBrains Mono"
          fontSize={88}
          fill={magazine ? violet : blue}
          style={monoStyle}
        >
          {magazine ? "false" : "true"}
        </text>
      </g>
      <g
        visibility={highlight > 0 ? "visible" : "hidden"}
        transform={enterTransform(1640, 620, highlight)}
      >
        <rect
          x={-180}
          y={-140}
          width={360}
          height={280}
          rx={24}
          fill="none"
          stroke={pink}
          strokeWidth={4}
        />
      </g>
    </svg>
  );
}
