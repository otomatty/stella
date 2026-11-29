import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const blue = "#2563EB";
const violet = "#8330C7";
const grey = "#DDDDE2";
const ink = "#0E0E10";
const green = "#16a34a";
const red = "#e5342b";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const enterTransform = (x: number, y: number, amount: number) =>
  `translate(${x} ${y}) scale(${0.94 + 0.06 * amount})`;
const leftBrace = [
  "M-400 -130 C-450 -130 -450 -110 -450 -80",
  "V-40 Q-450 0 -490 0 Q-450 0 -450 40",
  "V80 C-450 110 -450 130 -400 130",
].join(" ");
const rightBrace = [
  "M500 -130 C550 -130 550 -110 550 -80",
  "V-40 Q550 0 590 0 Q550 0 550 40",
  "V80 C550 110 550 130 500 130",
].join(" ");

function Braces() {
  return (
    <g fill="none" stroke={violet} strokeWidth={8} strokeLinecap="round">
      <path d={leftBrace} />
      <path d={rightBrace} />
    </g>
  );
}

// 0: 型と値、1: title の一致、2: pages の一致、3: pages を省く、4: 不足。
export default function ObjectTypeCheck({ beats }: MotionProps) {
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
  const titleMatch = enter(1);
  const pagesMatch = enter(2);
  const present = interpolate(at(3), [0, 0.3], [1, 0], clamp);
  const missing = enter(4);

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: "#FFFFFF" }}
    >
      {/* y=960 以降は字幕用。型と本は同じ位置に残し、対応する行だけを結びます。 */}
      <g opacity={opening} transform={enterTransform(960, 320, opening)}>
        <text y={-170} textAnchor="middle" fontSize={32}>
          引数の型
        </text>
        <Braces />
        <g fontFamily="JetBrains Mono" fontSize={56} fill={violet}>
          <text x={-240} y={-50}>
            title: string
          </text>
          <text x={-240} y={70}>
            pages: number
          </text>
        </g>
      </g>

      <g opacity={opening} transform={enterTransform(960, 700, opening)}>
        <text y={-170} textAnchor="middle" fontSize={32}>
          渡す本
        </text>
        <Braces />
        <g fontFamily="JetBrains Mono, Noto Sans JP" fontSize={56}>
          <text x={-240} y={-50} fill={violet}>
            title:
          </text>
          <rect x={-18} y={-108} width={324} height={80} rx={16} fill={blue} />
          <text x={-4} y={-50} fill="#FFFFFF">
            {'"海の図鑑"'}
          </text>
          {/* 消すときは拡大縮小せず、不透明度だけを下げます。 */}
          <g opacity={present}>
            <text x={-240} y={70} fill={violet}>
              pages:
            </text>
            <rect x={-18} y={12} width={132} height={80} rx={16} fill={grey} />
            <text x={-4} y={70}>
              240
            </text>
          </g>
        </g>
      </g>

      {/* title は左、pages は右を通して、線を交差させません。 */}
      <g opacity={titleMatch * present} transform={enterTransform(600, 440, titleMatch)}>
        <path
          d="M80 -190 H0 V190 H80"
          fill="none"
          stroke={green}
          strokeWidth={4}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <circle cy={30} r={32} fill="#FFFFFF" />
        <circle cy={30} r={20} fill="none" stroke={green} strokeWidth={5} />
      </g>
      <g opacity={pagesMatch * present} transform={enterTransform(1360, 560, pagesMatch)}>
        <path
          d="M-160 -190 H0 V190 H-240"
          fill="none"
          stroke={green}
          strokeWidth={4}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <circle cy={-30} r={32} fill="#FFFFFF" />
        <circle cy={-30} r={20} fill="none" stroke={green} strokeWidth={5} />
      </g>

      <g opacity={missing} transform={enterTransform(1230, 370, missing)} fill={red}>
        <path
          d="M-16 -16 L16 16 M16 -16 L-16 16"
          stroke={red}
          strokeWidth={6}
          strokeLinecap="round"
        />
        <text x={40} y={13} fontSize={34}>
          足りない
        </text>
      </g>
    </svg>
  );
}
