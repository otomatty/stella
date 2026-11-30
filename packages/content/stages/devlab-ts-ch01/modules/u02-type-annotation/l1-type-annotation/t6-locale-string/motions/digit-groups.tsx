import {
  Easing,
  interpolate,
  interpolateColors,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const ink = "#0E0E10";
const violet = "#8330C7";
const blue = "#2563EB";
const pink = "#E62F9A";
const white = "#FFFFFF";
const fontSize = 120;
const spacing = 72;
const ungroupedX = 744;
const groupedX = 708;
const digitY = 470;
const bracketY = 500;
const bracketHeight = 12;
const bracketInset = 6;
const labelX = 960;
const labelY = 660;
const labelSize = 56;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const enterTransform = (x: number, y: number, amount: number) =>
  `translate(${x} ${y}) scale(${0.94 + 0.06 * amount})`;
const groupedSlot = (index: number) => (index === 0 ? 0 : index <= 3 ? index + 1 : index + 2);
const digitX = (index: number, amount: number) => {
  const start = ungroupedX + spacing * index;
  const end = groupedX + spacing * groupedSlot(index);
  return start + (end - start) * amount;
};
const digits = Array.from("1284560", (text, index) => ({ text, index }));
const groups = [
  { first: 4, last: 6, delay: 0 },
  { first: 1, last: 3, delay: 0.5 },
  { first: 0, last: 0, delay: 1 },
] as const;
const commaSlots = [1, 5] as const;
const quoteSlots = [-1, 9] as const;

// 0: 数値、1: 右から 3 桁ずつのまとまり、2: カンマ、3: 文字列。
export default function DigitGroups({ beats }: MotionProps) {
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
            durationInFrames: Math.max(1, Math.round(0.3 * fps)),
            config: { damping: 24, overshootClamping: true },
          }),
        );
  const opening = enter(0);
  const spread = interpolate(at(2), [0, 0.6], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const comma = enter(2, 0.4);
  const bracketFade = interpolate(at(3), [0, 0.3], [1, 0], clamp);
  const quote = enter(3, 0.2);
  const stringFade = interpolate(at(3), [0.2, 0.5], [0, 1], clamp);
  const digitColor = interpolateColors(stringFade, [0, 1], [ink, blue]);
  const commaColor = interpolateColors(stringFade, [0, 1], [pink, blue]);

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="JetBrains Mono"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {/* y=960 以降は字幕用。文字は各マスの中央を基準に出します。 */}
      {digits.map((digit) => (
        <g
          key={digit.index}
          opacity={opening}
          transform={enterTransform(digitX(digit.index, spread), digitY, opening)}
          fill={digitColor}
        >
          <text textAnchor="middle" fontSize={fontSize}>
            {digit.text}
          </text>
        </g>
      ))}

      {/* 括弧は数字と同じ量だけ動かし、マスの両端から 6px 内側に置きます。 */}
      {groups.map((group) => {
        const appear = enter(1, group.delay);
        const left = digitX(group.first, spread) - spacing / 2 + bracketInset;
        const right = digitX(group.last, spread) + spacing / 2 - bracketInset;
        const center = (left + right) / 2;
        const halfWidth = (right - left) / 2;

        return (
          <g
            key={group.first}
            opacity={appear * bracketFade}
            transform={enterTransform(center, bracketY, appear)}
          >
            <path
              d={`M ${-halfWidth} ${-bracketHeight} V 0 H ${halfWidth} V ${-bracketHeight}`}
              fill="none"
              stroke={violet}
              strokeWidth={4}
            />
          </g>
        );
      })}

      {commaSlots.map((slot) => (
        <g
          key={slot}
          opacity={comma}
          transform={enterTransform(groupedX + spacing * slot, digitY, comma)}
          fill={commaColor}
        >
          <text textAnchor="middle" fontSize={fontSize}>
            ,
          </text>
        </g>
      ))}
      {quoteSlots.map((slot) => (
        <g
          key={slot}
          opacity={quote}
          transform={enterTransform(groupedX + spacing * slot, digitY, quote)}
          fill={blue}
        >
          <text textAnchor="middle" fontSize={fontSize}>
            {'"'}
          </text>
        </g>
      ))}

      <g opacity={opening} transform={enterTransform(labelX, labelY, opening)} fill={violet}>
        <text textAnchor="middle" fontSize={labelSize} opacity={1 - stringFade}>
          number
        </text>
        <text textAnchor="middle" fontSize={labelSize} opacity={stringFade}>
          string
        </text>
      </g>
    </svg>
  );
}
