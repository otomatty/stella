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
const grey = "#DDDDE2";
const muted = "#5C5C66";
const white = "#FFFFFF";
const labelX = 560;
const labelY = 250;
const labelSize = 36;
const inputX = 960;
const inputY = 340;
const inputWidth = 800;
const inputHeight = 120;
const characterX = 600;
const characterY = 362;
const characterSize = 64;
const spacing = 38.4;
const badgeX = 960;
const badgeY = 700;
const badgeWidth = 560;
const badgeHeight = 150;
const notchRadius = 22;
const nameX = 680;
const nameY = 600;
const nameSize = 40;
const resultY = 726;
const resultSize = 72;
const resultSpacing = 43.2;
const flightY = 510;
const flightOffset = 24;
const flightDuration = 0.5;
const changeDuration = 0.08;
const changeOffset = 12;
const changeEnd = flightDuration / 2;
const colorDelay = 0.3;
const colorDuration = 0.15;
const badgeTop = badgeY - badgeHeight / 2;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const enterTransform = (x: number, y: number, amount: number) =>
  `translate(${x} ${y}) scale(${0.94 + 0.06 * amount})`;
const characters = Array.from("summer", (text, index) => ({
  id: `${text}-${index}`,
  text,
  upper: text.toUpperCase(),
  index,
  typeDelay: 0.3 + 0.2 * index,
  flightDelay: 0.5 + 0.25 * index,
}));
const resultLeft = badgeX - (characters.length * resultSpacing) / 2;
const quoteXs = [resultLeft - resultSpacing, resultLeft + characters.length * resultSpacing];
const quoteDelay = 0.5 + 0.25 * (characters.length - 1) + flightDuration;
const curve = (start: number, first: number, second: number, end: number, amount: number) =>
  (1 - amount) ** 3 * start +
  3 * (1 - amount) ** 2 * amount * first +
  3 * (1 - amount) * amount ** 2 * second +
  amount ** 3 * end;

// 欄の下へ降り、名札より上で右へ寄り、名札の右から札の中央へ入ります。
const flightPosition = (sourceX: number, targetX: number, travel: number, elapsed: number) => {
  if (travel < 0.2) {
    return {
      x: sourceX,
      y: interpolate(travel, [0, 0.2], [characterY, flightY], clamp),
    };
  }
  if (travel < 0.5) {
    return {
      x: curve(
        sourceX,
        sourceX,
        targetX + flightOffset,
        targetX + flightOffset,
        (travel - 0.2) / 0.3,
      ),
      y: flightY,
    };
  }
  const amount = (travel - 0.5) / 0.5;
  return {
    x: curve(targetX + flightOffset, targetX + flightOffset, targetX, targetX, amount),
    // 文字全体が縁を通る 0.15 秒を、黒から白への変化とそろえます。
    y: interpolate(
      elapsed,
      [changeEnd, colorDelay, colorDelay + colorDuration, flightDuration],
      [flightY, badgeTop, badgeTop + resultSize, resultY],
      clamp,
    ),
  };
};

// 0: 小文字の入力、1: 写しを大文字にする、2: 元の入力を囲む。
export default function UpperLetters({ beats }: MotionProps) {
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
  const result = enter(1);
  const quotes = enter(1, quoteDelay);
  const annotation = enter(2);

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="JetBrains Mono"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {/* y=960 以降は字幕用。欄の名前と入力欄は前の動画と同じ形です。 */}
      <g opacity={opening} transform={enterTransform(labelX, labelY, opening)} fill={muted}>
        <text fontFamily="Noto Sans JP" fontSize={labelSize}>
          クーポンコード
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
      {characters.map((character) => {
        const letter = interpolate(
          at(0),
          [character.typeDelay, character.typeDelay + 0.15],
          [0, 1],
          clamp,
        );
        return (
          <text
            key={character.id}
            x={characterX + spacing * character.index}
            y={characterY}
            fontSize={characterSize}
            opacity={letter}
          >
            {character.text}
          </text>
        );
      })}

      <g opacity={result} transform={enterTransform(badgeX, badgeY, result)}>
        <rect
          x={-badgeWidth / 2}
          y={-badgeHeight / 2}
          width={badgeWidth}
          height={badgeHeight}
          rx={24}
          fill={blue}
        />
        <circle cx={-badgeWidth / 2} cy={0} r={notchRadius} fill={white} />
        <circle cx={badgeWidth / 2} cy={0} r={notchRadius} fill={white} />
      </g>
      <g opacity={result} transform={enterTransform(nameX, nameY, result)} fill={violet}>
        <text fontSize={nameSize}>coupon</text>
      </g>

      {characters.map((character) => {
        const delay = character.flightDelay;
        const elapsed = at(1) - delay;
        const travel = interpolate(at(1), [delay, delay + flightDuration], [0, 1], {
          ...clamp,
          easing: Easing.inOut(Easing.cubic),
        });
        const change = interpolate(elapsed, [changeEnd - changeDuration, changeEnd], [0, 1], {
          ...clamp,
          easing: Easing.inOut(Easing.cubic),
        });
        const sourceX = characterX + spacing * character.index;
        const targetX = resultLeft + resultSpacing * character.index;
        const position = flightPosition(sourceX, targetX, travel, elapsed);
        const size = interpolate(travel, [0, 1], [characterSize, resultSize], clamp);
        const color = interpolate(elapsed, [colorDelay, colorDelay + colorDuration], [0, 1], clamp);

        return (
          <g key={character.id} opacity={elapsed < 0 ? 0 : 1}>
            {/* 欄と札の間で大文字に替え、札の上端を通る間に白くします。 */}
            <text
              x={position.x}
              y={position.y - changeOffset * change}
              fontSize={size}
              opacity={1 - change}
            >
              {character.text}
            </text>
            <text
              x={position.x}
              y={position.y + changeOffset * (1 - change)}
              fontSize={resultSize}
              fill={interpolateColors(color, [0, 1], [ink, white])}
              opacity={change}
            >
              {character.upper}
            </text>
          </g>
        );
      })}

      {/* 引用符のために左右へ 1 文字ぶんずつ空け、最後の着地後に出します。 */}
      {quoteXs.map((x) => (
        <g key={x} opacity={quotes} transform={enterTransform(x, resultY, quotes)} fill={white}>
          <text fontSize={resultSize}>{'"'}</text>
        </g>
      ))}

      {/* 左右の余白を保ち、縮小中も入力欄に触れないよう枠の寸法だけを変えます。 */}
      <rect
        x={inputX - (840 * (0.99 + 0.01 * annotation)) / 2}
        y={312.5 - (215 * (0.94 + 0.06 * annotation)) / 2}
        width={840 * (0.99 + 0.01 * annotation)}
        height={215 * (0.94 + 0.06 * annotation)}
        rx={28}
        fill="none"
        stroke={pink}
        strokeWidth={4}
        opacity={annotation}
      />
    </svg>
  );
}
