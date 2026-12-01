import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const ink = "#0E0E10";
const violet = "#8330C7";
const blue = "#2563EB";
const grey = "#DDDDE2";
const muted = "#5C5C66";
const white = "#FFFFFF";
const labelX = 560;
const labelY = 300;
const labelSize = 36;
const inputX = 960;
const inputY = 390;
const inputWidth = 800;
const inputHeight = 120;
const characterX = 600;
const characterY = 412;
const characterSize = 64;
const spacing = 38.4;
const cursorTop = 352;
const cursorBottom = 428;
const cursorGap = 6;
const countY = 500;
const countSize = 36;
const expressionX = 560;
const expressionY = 660;
const expressionSize = 56;
const badgeX = 1250;
const badgeY = 640;
const badgeWidth = 140;
const badgeHeight = 100;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const enterTransform = (x: number, y: number, amount: number) =>
  `translate(${x} ${y}) scale(${0.94 + 0.06 * amount})`;
const characters = Array.from("Sora", (text, index) => ({
  text,
  index,
  delay: 0.4 + 0.45 * index,
}));

// 0: ニックネームの入力、1: 文字数、2: 最後の文字を削除。
export default function LengthCounter({ beats }: MotionProps) {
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
  const result = enter(1, 1.3);
  const lastFade = interpolate(at(2), [0, 0.3], [1, 0], clamp);
  const remove = interpolate(at(2), [0, 0.3], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const countFade = interpolate(at(2), [0.2, 0.5], [0, 1], clamp);
  const typed = characters.reduce(
    (total, character) =>
      total +
      interpolate(at(0), [character.delay, character.delay + 0.15], [0, 1], {
        ...clamp,
        easing: Easing.inOut(Easing.cubic),
      }),
    0,
  );
  const cursorX = characterX + spacing * (typed - remove) + cursorGap;
  const cursorOpacity = Math.floor(frame / fps / 0.5) % 2 === 0 ? 1 : 0;

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="JetBrains Mono"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {/* y=960 以降は字幕用。欄の名前は左端、入力欄は中央を基準に出します。 */}
      <g opacity={opening} transform={enterTransform(labelX, labelY, opening)} fill={muted}>
        <text fontFamily="Noto Sans JP" fontSize={labelSize}>
          ニックネーム
        </text>
      </g>
      <g opacity={opening} transform={enterTransform(inputX, inputY, opening)}>
        <rect
          x={-inputWidth / 2}
          y={-inputHeight / 2}
          width={inputWidth}
          height={inputHeight}
          rx={20}
          fill={white}
          stroke={grey}
          strokeWidth={3}
        />
      </g>

      {/* 文字は位置を固定してフェードし、数は各文字の中央にそろえます。 */}
      {characters.map((character) => {
        const x = characterX + spacing * character.index;
        const letter = interpolate(at(0), [character.delay, character.delay + 0.15], [0, 1], clamp);
        const count = enter(1, character.index * 0.25);
        const fade = character.index === characters.length - 1 ? lastFade : 1;

        return (
          <g key={character.text}>
            <text x={x} y={characterY} fontSize={characterSize} opacity={letter * fade}>
              {character.text}
            </text>
            <g
              opacity={count * fade}
              transform={enterTransform(x + spacing / 2, countY, count)}
              fill={blue}
            >
              <text textAnchor="middle" fontSize={countSize}>
                {character.index + 1}
              </text>
            </g>
          </g>
        );
      })}

      <line
        x1={cursorX}
        x2={cursorX}
        y1={cursorTop}
        y2={cursorBottom}
        stroke={violet}
        strokeWidth={4}
        opacity={opening * cursorOpacity}
      />

      {/* 式の右端と札の左端に 116px の余白を取り、それぞれの位置で出します。 */}
      <g opacity={result} transform={enterTransform(expressionX, expressionY, result)}>
        <text fontSize={expressionSize}>nickname.length</text>
      </g>
      <g opacity={result} transform={enterTransform(badgeX, badgeY, result)}>
        <rect
          x={-badgeWidth / 2}
          y={-badgeHeight / 2}
          width={badgeWidth}
          height={badgeHeight}
          rx={20}
          fill={grey}
        />
        <text
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={expressionSize}
          opacity={1 - countFade}
        >
          4
        </text>
        <text
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={expressionSize}
          opacity={countFade}
        >
          3
        </text>
      </g>
    </svg>
  );
}
