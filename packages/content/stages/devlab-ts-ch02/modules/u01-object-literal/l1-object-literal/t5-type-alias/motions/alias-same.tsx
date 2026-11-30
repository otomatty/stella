import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const violet = "#8330C7";
const grey = "#DDDDE2";
const ink = "#0E0E10";
const pink = "#E62F9A";
const useFontSize = 44;
const halfWidth = useFontSize * 0.6;
const buildPrefix = "buildBook(...): ";
const formatPrefix = "formatBook(book: ";
const buildWidth = (buildPrefix.length + "Book".length) * halfWidth;
const formatWidth = (formatPrefix.length + "Book)".length) * halfWidth;
const buildBookX = 500 - buildWidth / 2 + (buildPrefix.length + 2) * halfWidth;
const formatBookX = 1400 - formatWidth / 2 + (formatPrefix.length + 2) * halfWidth;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const enterTransform = (x: number, y: number, amount: number) =>
  `translate(${x} ${y}) scale(${0.94 + 0.06 * amount})`;

// 0: 名前と元の型、1: 戻り値から名前へ、2: 引数から名前へ、3: 型の中身。
export default function AliasSame({ beats }: MotionProps) {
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
  const definitionLink = interpolate(at(0), [0.3, 1.1], [0, 1], clamp);
  const returned = enter(1);
  const returnLink = interpolate(at(1), [0.5, 1.7], [0, 1], clamp);
  const argument = enter(2);
  const argumentLink = interpolate(at(2), [0.5, 1.7], [0, 1], clamp);
  const definition = enter(3);

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="JetBrains Mono"
      fill={ink}
      style={{ backgroundColor: "#FFFFFF" }}
    >
      {/* y=960 以降は字幕用。線は元の型の外側を通し、文字に重ねません。 */}
      <g fill="none" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M960 258 V360"
          pathLength={1}
          stroke={grey}
          strokeDasharray={1}
          strokeDashoffset={1 - definitionLink}
          opacity={opening}
        />
        <path
          d={`M${buildBookX} 716 V620 H300 V200 H820`}
          pathLength={1}
          stroke={violet}
          strokeDasharray={1}
          strokeDashoffset={1 - returnLink}
          opacity={returned}
        />
        <path
          d={`M${formatBookX} 716 V620 H1620 V200 H1100`}
          pathLength={1}
          stroke={violet}
          strokeDasharray={1}
          strokeDashoffset={1 - argumentLink}
          opacity={argument}
        />
      </g>

      <g opacity={opening} transform={enterTransform(960, 200, opening)}>
        <rect
          x={-140}
          y={-58}
          width={280}
          height={116}
          rx={24}
          fill="#FFFFFF"
          stroke={violet}
          strokeWidth={4}
        />
        <text y={20} textAnchor="middle" fontSize={56} fill={violet}>
          Book
        </text>
      </g>

      <g opacity={opening} transform={enterTransform(960, 420, opening)}>
        <text y={16} textAnchor="middle" fontSize={48}>
          <tspan>{"{ "}</tspan>
          <tspan fill={violet}>title</tspan>
          <tspan>{": string; "}</tspan>
          <tspan fill={violet}>pages</tspan>
          <tspan>{": number }"}</tspan>
        </text>
      </g>

      <g opacity={returned} transform={enterTransform(500, 760, returned)}>
        <text y={16} textAnchor="middle" fontSize={useFontSize}>
          <tspan>{buildPrefix}</tspan>
          <tspan fill={violet}>Book</tspan>
        </text>
      </g>
      <g opacity={argument} transform={enterTransform(1400, 760, argument)}>
        <text y={16} textAnchor="middle" fontSize={useFontSize}>
          <tspan>{formatPrefix}</tspan>
          <tspan fill={violet}>Book</tspan>
          <tspan>)</tspan>
        </text>
      </g>

      <g opacity={definition} transform={enterTransform(960, 420, definition)}>
        <rect
          x={-500}
          y={-60}
          width={1000}
          height={120}
          rx={24}
          fill="none"
          stroke={pink}
          strokeWidth={4}
        />
      </g>
    </svg>
  );
}
