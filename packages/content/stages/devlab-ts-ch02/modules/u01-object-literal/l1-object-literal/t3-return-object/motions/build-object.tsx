import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const blue = "#2563EB";
const violet = "#8330C7";
const grey = "#DDDDE2";
const ink = "#0E0E10";
const pink = "#E62F9A";
// 呼び出し内の値の中心を、半角・全角それぞれの文字幅から求めます。
const callFontSize = 56;
const halfWidth = callFontSize * 0.6;
const callPrefixWidth = "buildBook(".length * halfWidth;
const callTitleWidth = 4 * callFontSize + 2 * halfWidth;
const callSeparatorWidth = ", ".length * halfWidth;
const callPagesWidth = "240".length * halfWidth;
const callWidth =
  callPrefixWidth + callTitleWidth + callSeparatorWidth + callPagesWidth + halfWidth;
const callLeft = 960 - callWidth / 2;
const callTitleX = callLeft + callPrefixWidth + callTitleWidth / 2;
const callPagesX =
  callLeft + callPrefixWidth + callTitleWidth + callSeparatorWidth + callPagesWidth / 2;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const easedClamp = { ...clamp, easing: Easing.inOut(Easing.cubic) };
const enterTransform = (x: number, y: number, amount: number) =>
  `translate(${x} ${y}) scale(${0.94 + 0.06 * amount})`;
const leftBrace = [
  "M-280 -180 C-340 -180 -340 -150 -340 -110",
  "V-60 Q-340 0 -380 0 Q-340 0 -340 60",
  "V110 C-340 150 -340 180 -280 180",
].join(" ");
const rightBrace = [
  "M340 -180 C400 -180 400 -150 400 -110",
  "V-60 Q400 0 440 0 Q400 0 400 60",
  "V110 C400 150 400 180 340 180",
].join(" ");

// 0: 呼び出し、1: 値の写しを引数へ、2: プロパティへ、3: 戻り値。
export default function BuildObject({ beats }: MotionProps) {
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
  const argumentsIn = enter(1);
  // 戻り値の枠に付いた札に見えないよう、引数の名札を消します。
  const argumentLabelsOpacity = argumentsIn * interpolate(at(3), [0, 0.4], [1, 0], easedClamp);
  // 値の札は呼び出しの下に現れ、引数の名札の上へ移ります。
  const valuesIn = interpolate(at(1), [0, 0.3], [0, 1], easedClamp);
  const toArguments = interpolate(at(1), [0.2, 1.2], [0, 1], easedClamp);
  const object = enter(2);
  const returned = enter(3);
  // pages を先に動かし、どちらの札も横移動を終えてから縦に下ろします。
  // 文1の出始めで幅330の札どうしが重ならないよう、出現位置を左右へ40ずつ離します。
  const titleX = interpolate(
    at(2),
    [0.9, 1.4],
    [interpolate(toArguments, [0, 1], [callTitleX - 40, 620], clamp), 1060],
    easedClamp,
  );
  const titleY = interpolate(
    at(2),
    [1.4, 1.9],
    [interpolate(toArguments, [0, 1], [270, 400], clamp), 680],
    easedClamp,
  );
  const pagesX = interpolate(
    at(2),
    [0.3, 0.8],
    [interpolate(toArguments, [0, 1], [callPagesX + 40, 1320], clamp), 1060],
    easedClamp,
  );
  const pagesY = interpolate(
    at(2),
    [0.8, 1.4],
    [interpolate(toArguments, [0, 1], [270, 400], clamp), 840],
    easedClamp,
  );

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: "#FFFFFF" }}
    >
      {/* y=960 以降は字幕用。呼び出しは残し、値の写しだけを動かします。 */}
      <g
        opacity={opening}
        transform={enterTransform(960, 160, opening)}
        fontFamily="JetBrains Mono, Noto Sans JP"
        fontSize={callFontSize}
      >
        <text y={20} textAnchor="middle">
          <tspan>buildBook(</tspan>
          <tspan fill={blue}>{'"海の図鑑"'}</tspan>
          <tspan>{", "}</tspan>
          <tspan>240</tspan>
          <tspan>)</tspan>
        </text>
      </g>

      <g
        opacity={argumentLabelsOpacity}
        transform={enterTransform(620, 540, argumentsIn)}
        fontFamily="JetBrains Mono"
        fontSize={56}
        fill={violet}
      >
        <text textAnchor="middle">title</text>
      </g>
      <g
        opacity={argumentLabelsOpacity}
        transform={enterTransform(1320, 540, argumentsIn)}
        fontFamily="JetBrains Mono"
        fontSize={56}
        fill={violet}
      >
        <text textAnchor="middle">pages</text>
      </g>

      <g opacity={object} transform={enterTransform(960, 760, object)}>
        <g fill="none" stroke={violet} strokeWidth={10} strokeLinecap="round">
          <path d={leftBrace} />
          <path d={rightBrace} />
        </g>
        <g fontFamily="JetBrains Mono" fontSize={56} fill={violet}>
          <text x={-100} y={-60} textAnchor="end">
            title:
          </text>
          <text x={-100} y={100} textAnchor="end">
            pages:
          </text>
        </g>
      </g>

      <g opacity={valuesIn} transform={enterTransform(titleX, titleY, valuesIn)}>
        <rect x={-165} y={-68} width={330} height={136} rx={24} fill={blue} />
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
      <g opacity={valuesIn} transform={enterTransform(pagesX, pagesY, valuesIn)}>
        <rect x={-165} y={-68} width={330} height={136} rx={24} fill={grey} />
        <text y={20} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={56}>
          240
        </text>
      </g>

      <g opacity={returned} transform={enterTransform(990, 760, returned)}>
        <rect
          x={-450}
          y={-190}
          width={900}
          height={380}
          rx={28}
          fill="none"
          stroke={pink}
          strokeWidth={4}
        />
      </g>
      <g opacity={returned} transform={enterTransform(1590, 760, returned)}>
        <rect x={-88} y={-34} width={176} height={68} rx={16} fill={pink} />
        <text y={12} textAnchor="middle" fontSize={36} fill="#FFFFFF">
          戻り値
        </text>
      </g>
    </svg>
  );
}
