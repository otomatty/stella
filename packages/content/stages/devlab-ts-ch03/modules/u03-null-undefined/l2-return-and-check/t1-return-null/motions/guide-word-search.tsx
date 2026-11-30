// 通常の文だけを数えます。term・dialog の文は共通処理が重ねて表示します。
// 0: 式と案内板Aを出し、少し遅れて案内板Bを出す。
// 1: Aのマス0〜1を探す枠で囲み、indexOfに下線を引く。
// 2: 見つかった2文字と番号0を強調し、位置0の札を出す。
// 3: 枠をBへ移し、0〜1、1〜2、2〜3で止めて探し、枠を消して✕を出す。
// 4: 見つからなかった結果として、位置-1の札を出す。
// 5: ✕を消して-1を薄くし、矢印を伸ばしてnullと「見つからない」を出す。
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const blue = "#2563EB";
const violet = "#8330C7";
const grey = "#DDDDE2";
const topGrey = "#EEEEF1";
const sideGrey = "#B8B8C2";
const white = "#FFFFFF";
const ink = "#0E0E10";
const pink = "#E62F9A";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const enterTransform = (x: number, y: number, amount: number) =>
  `translate(${x} ${y}) scale(${0.94 + 0.06 * amount})`;
const enterAround = (x: number, y: number, amount: number) =>
  `${enterTransform(x, y, amount)} translate(${-x} ${-y})`;

function Mono({
  x,
  y,
  size,
  children,
  fill = ink,
  anchor = "middle",
  width,
}: {
  x: number;
  y: number;
  size: number;
  children: string;
  fill?: string;
  anchor?: "start" | "middle" | "end";
  width?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      fontFamily="JetBrains Mono"
      fontSize={size}
      textAnchor={anchor}
      fill={fill}
      textLength={width ?? children.length * size * 0.6}
      lengthAdjust="spacingAndGlyphs"
      xmlSpace="preserve"
      style={{
        fontVariantLigatures: "none",
        fontFeatureSettings: '"liga" 0, "calt" 0',
      }}
    >
      {children}
    </text>
  );
}

function GuideBoard({ y, letters, found = 0 }: { y: number; letters: string; found?: number }) {
  return (
    <g>
      <rect x={160} y={y} width={660} height={250} rx={24} fill={blue} />
      {Array.from(letters).map((letter, index) => (
        <g key={letter}>
          <rect x={210 + index * 150} y={y + 30} width={120} height={130} rx={14} fill={white} />
          {index < 2 && (
            <rect
              x={210 + index * 150}
              y={y + 30}
              width={120}
              height={130}
              rx={14}
              fill={topGrey}
              opacity={found}
            />
          )}
          <text x={270 + index * 150} y={y + 122} textAnchor="middle" fontSize={80}>
            {letter}
          </text>
          {index === 0 && <circle cx={270} cy={y + 197} r={28} fill={pink} opacity={found} />}
          <Mono x={270 + index * 150} y={y + 210} size={36} fill={white}>
            {String(index)}
          </Mono>
        </g>
      ))}
    </g>
  );
}

function PositionCard({ y, missing = false }: { y: number; missing?: boolean }) {
  return (
    <g>
      <text x={1030} y={y + 95} textAnchor="end" fontSize={36}>
        結果
      </text>
      <rect x={1060} y={y} width={200} height={160} rx={24} fill={missing ? sideGrey : blue} />
      <Mono x={1160} y={y + 115} size={96} fill={missing ? ink : white}>
        {missing ? "-1" : "0"}
      </Mono>
    </g>
  );
}

export default function GuideWordSearch({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  const pace = (index: number) => {
    const beat = beats[index];
    return beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / 2.2) : 1;
  };
  const progress = (index: number, start: number, end: number) =>
    interpolate(at(index), [start * pace(index), end * pace(index)], [0, 1], clamp);
  const enter = (index: number, delay = 0) =>
    at(index) < delay * pace(index)
      ? 0
      : spring({
          frame: (at(index) / pace(index) - delay) * fps,
          fps,
          durationInFrames: Math.max(1, Math.round(0.4 * fps)),
          config: { damping: 24, overshootClamping: true },
        });

  const opening = enter(0);
  const boardB = enter(0, 0.25);
  const searchEnter = enter(1);
  const found = progress(2, 0, 0.3);
  const resultA = enter(2, 0.35);
  // Bの各位置で止まり、最後の2文字も見せてから枠を消します。
  const searchX = 200 + 150 * progress(3, 0.7, 1) + 150 * progress(3, 1.3, 1.6);
  const searchY = 220 + 360 * progress(3, 0, 0.4);
  const searchFade = 1 - progress(3, 1.85, 2.05);
  const cross = enter(3, 1.85) * (1 - progress(5, 0, 0.25));
  const resultB = enter(4);
  const resultBFade = 1 - 0.5 * progress(5, 0, 0.35);
  const arrow = progress(5, 0.35, 0.95);
  const nullEnter = enter(5, 1);

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {/* y=960以降は字幕用に空けます。式の左右は47.2pxずつ空けます。 */}
      <g opacity={opening} transform={enterAround(960, 95, opening)}>
        <rect x={620} y={40} width={680} height={110} rx={20} fill={grey} />
        <Mono x={667.2} y={112} size={48} width={172.8} anchor="start">
          guide.
        </Mono>
        <Mono x={840} y={112} size={48} width={201.6} anchor="start" fill={blue}>
          indexOf
        </Mono>
        <Mono x={1041.6} y={112} size={48} width={57.6} anchor="start">
          {'("'}
        </Mono>
        <text x={1099.2} y={112} fontSize={48} textLength={96} lengthAdjust="spacingAndGlyphs">
          図鑑
        </text>
        <Mono x={1195.2} y={112} size={48} width={57.6} anchor="start">
          {'")'}
        </Mono>
        <rect
          x={840}
          y={124}
          width={201.6 * progress(1, 0, 0.4)}
          height={6}
          rx={3}
          fill={pink}
          opacity={1 - progress(2, 0.7, 1)}
        />
      </g>

      <g opacity={opening} transform={enterAround(490, 325, opening)}>
        <GuideBoard y={200} letters="図鑑の棚" found={found} />
      </g>
      <g opacity={boardB} transform={enterAround(490, 685, boardB)}>
        <GuideBoard y={560} letters="小説の棚" />
      </g>
      <g
        opacity={searchEnter * searchFade}
        transform={enterAround(searchX + 145, searchY + 75, searchEnter)}
      >
        <rect
          x={searchX}
          y={searchY}
          width={290}
          height={150}
          rx={18}
          fill="none"
          stroke={pink}
          strokeWidth={6}
        />
      </g>

      <g opacity={resultA} transform={enterAround(1160, 325, resultA)}>
        <PositionCard y={245} />
      </g>
      <g opacity={cross} transform={enterTransform(889, 685, cross)}>
        <rect x={-30} y={-6} width={60} height={12} rx={6} fill={pink} transform="rotate(45)" />
        <rect x={-30} y={-6} width={60} height={12} rx={6} fill={pink} transform="rotate(-45)" />
      </g>
      <g opacity={resultB * resultBFade} transform={enterAround(1160, 685, resultB)}>
        <PositionCard y={605} missing />
      </g>
      <g transform={`translate(1290 685) scale(${arrow} 1) translate(-1290 -685)`}>
        <rect x={1290} y={677} width={140} height={16} fill={ink} />
        <path d="M1430 660 L1462 685 L1430 710 Z" fill={ink} />
      </g>
      <g opacity={nullEnter} transform={enterAround(1620, 685, nullEnter)}>
        <text x={1620} y={580} textAnchor="middle" fontSize={36}>
          見つからない
        </text>
        <rect x={1480} y={605} width={280} height={160} rx={24} fill={violet} />
        <Mono x={1620} y={712} size={80} fill={white}>
          null
        </Mono>
      </g>
    </svg>
  );
}
