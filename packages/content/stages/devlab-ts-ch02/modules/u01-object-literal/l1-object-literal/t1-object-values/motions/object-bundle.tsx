import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const blue = "#2563EB";
const violet = "#8330C7";
const grey = "#DDDDE2";
const ink = "#0E0E10";
const pink = "#E62F9A";
const leftBrace = [
  "M-280 -230 C-340 -230 -340 -190 -340 -150",
  "V-60 Q-340 0 -380 0 Q-340 0 -340 60",
  "V150 C-340 190 -340 230 -280 230",
].join(" ");
const rightBrace = [
  "M340 -230 C400 -230 400 -190 400 -150",
  "V-60 Q400 0 440 0 Q400 0 400 60",
  "V150 C400 190 400 230 340 230",
].join(" ");
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const enterTransform = (x: number, y: number, amount: number) =>
  `translate(${x} ${y}) scale(${0.94 + 0.06 * amount})`;

// 通常の文だけを数えます。term の文は共通処理が重ねて表示します。
// 0: 値を並べてプロパティ名を添える、1: book。
export default function ObjectBundle({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  const enter = (index: number, delay = 0) =>
    at(index) < delay
      ? 0
      : Math.min(
          1,
          spring({
            frame: (at(index) - delay) * fps,
            fps,
            config: { damping: 24, overshootClamping: true },
          }),
        );
  const opening = enter(0);
  const travel = interpolate(at(0), [0.35, 1.55], [0, 1], clamp);
  const braces = enter(0, 1.15);
  const names = enter(0, 1.55);
  const book = enter(1);
  const titleX = interpolate(travel, [0, 1], [520, 1080]);
  const titleY = interpolate(travel, [0, 1], [520, 420]);
  const pagesX = interpolate(travel, [0, 1], [1400, 1080]);
  const pagesY = interpolate(travel, [0, 1], [520, 640]);

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: "#FFFFFF" }}
    >
      {/* y=960 以降は字幕用。値の札とコードの表記だけを描きます。 */}
      <g opacity={opening} transform={enterTransform(titleX, titleY, opening)}>
        <rect x={-180} y={-68} width={360} height={136} rx={24} fill={blue} />
        <text
          y={20}
          textAnchor="middle"
          fontFamily="JetBrains Mono, Noto Sans JP"
          fontSize={56}
          fill="#FFFFFF"
        >
          {'"海の図鑑"'}
        </text>
      </g>
      <g opacity={opening} transform={enterTransform(pagesX, pagesY, opening)}>
        <rect x={-180} y={-68} width={360} height={136} rx={24} fill={grey} />
        <text y={20} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={56}>
          240
        </text>
      </g>

      <g opacity={braces} transform={enterTransform(960, 530, braces)}>
        <g fill="none" stroke={violet} strokeWidth={10} strokeLinecap="round">
          <path d={leftBrace} />
          <path d={rightBrace} />
        </g>
      </g>
      <g
        opacity={names}
        transform={enterTransform(860, 420, names)}
        fontFamily="JetBrains Mono"
        fontSize={56}
        fill={violet}
      >
        <text y={20} textAnchor="end">
          title:
        </text>
      </g>
      <g
        opacity={names}
        transform={enterTransform(860, 640, names)}
        fontFamily="JetBrains Mono"
        fontSize={56}
        fill={violet}
      >
        <text y={20} textAnchor="end">
          pages:
        </text>
      </g>
      <g opacity={book} transform={enterTransform(960, 220, book)}>
        <text textAnchor="middle" fontFamily="JetBrains Mono" fontSize={64}>
          book
        </text>
        <line x1={-80} x2={80} y1={20} y2={20} stroke={pink} strokeWidth={4} />
      </g>
    </svg>
  );
}
