import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const ink = "#0E0E10";
const violet = "#8330C7";
const blue = "#2563EB";
const pink = "#E62F9A";
const grey = "#DDDDE2";
const labelX = 960;
const labelY = 230;
const boxY = 470;
const boxSize = 180;
const characterSize = 96;
const indexY = 650;
const indexSize = 64;
const annotationX = 560;
const outlineX = 660;
const outlineY = 370;
const outlineWidth = 200;
const outlineHeight = 320;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const enterTransform = (x: number, y: number, amount: number) =>
  `translate(${x} ${y}) scale(${0.94 + 0.06 * amount})`;
const characters = [
  { text: "名", x: 760, index: "0", delay: 0.9 },
  { text: "古", x: 960, index: "1", delay: 1.5 },
  { text: "屋", x: 1160, index: "2", delay: 2.1 },
] as const;

// 用語の文は共通処理で表示されます。0: 文字の箱、1: 番号、2: 最初の添字。
export default function CharIndex({ beats }: MotionProps) {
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
  const annotation = enter(2);
  const outline = interpolate(at(2), [0, 0.3], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: "#FFFFFF" }}
    >
      {/* y=960 以降は字幕用。箱と文字を一緒に、その中央から出します。 */}
      <g opacity={opening} transform={enterTransform(labelX, labelY, opening)} fill={violet}>
        <text textAnchor="middle" fontFamily="JetBrains Mono" fontSize={48}>
          city
        </text>
      </g>

      {characters.map((character, index) => {
        const box = enter(0, index * 0.15);
        const number = enter(1, character.delay);

        return (
          <g key={character.text}>
            <g opacity={box} transform={enterTransform(character.x, boxY, box)}>
              <rect
                x={-boxSize / 2}
                y={-boxSize / 2}
                width={boxSize}
                height={boxSize}
                rx={24}
                fill={grey}
              />
              <text textAnchor="middle" dominantBaseline="central" fontSize={characterSize}>
                {character.text}
              </text>
            </g>
            <g opacity={number} transform={enterTransform(character.x, indexY, number)} fill={blue}>
              <text textAnchor="middle" fontFamily="JetBrains Mono" fontSize={indexSize}>
                {character.index}
              </text>
            </g>
          </g>
        );
      })}

      {/* 枠は縮めずにフェードし、登場中も箱との間に 8px 以上の余白を残します。 */}
      <g opacity={outline}>
        <rect
          x={outlineX}
          y={outlineY}
          width={outlineWidth}
          height={outlineHeight}
          rx={28}
          fill="none"
          stroke={pink}
          strokeWidth={4}
        />
      </g>
      <g
        opacity={annotation}
        transform={enterTransform(annotationX, indexY, annotation)}
        fill={violet}
      >
        <text textAnchor="end" fontSize={44}>
          添字
        </text>
      </g>
    </svg>
  );
}
