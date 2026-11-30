// 0: 本棚と SHELVES の帯を出し、「絵本」「図鑑」の札を順に掛けます。
// 1: 各区画の string の札と、本棚の下に string[] の型の帯を出します。
// 2: 「雑誌」を出し、「絵本」を左へ、下へと外してから掛け替えます。
// 3: 札を元に戻し、値の型・readonly の型の帯・SHELVES as const へ切り替えます。
// 4: 錠前を出し、「雑誌」を手前で止めて24px戻し、✕と説明を出します。
// 5: ✕と説明を消し、型の帯を pink の枠で囲みます。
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

const books = [
  { x: 654, width: 38, height: 230, color: blue },
  { x: 700, width: 36, height: 270, color: violet },
  { x: 746, width: 40, height: 210, color: sideGrey },
  { x: 792, width: 38, height: 300, color: blue },
  { x: 838, width: 34, height: 250, color: pink },
  { x: 884, width: 40, height: 220, color: violet },
  { x: 989, width: 40, height: 280, color: violet },
  { x: 1035, width: 34, height: 220, color: sideGrey },
  { x: 1081, width: 38, height: 260, color: blue },
  { x: 1127, width: 40, height: 200, color: violet },
  { x: 1173, width: 36, height: 290, color: sideGrey },
  { x: 1219, width: 42, height: 240, color: blue },
];

function ShelfPlate({
  label,
  color,
  locked = 0,
}: {
  label: string;
  color: string;
  locked?: number;
}) {
  return (
    <g>
      <rect x={-130} y={-50} width={260} height={100} rx={18} fill={color} />
      <g opacity={locked} transform={enterTransform(-82, 0, locked)}>
        <path d="M-14 -4 V-18 A14 14 0 0 1 14 -18 V-4" fill="none" stroke={white} strokeWidth={8} />
        <rect x={-22} y={-7} width={44} height={36} rx={8} fill={white} />
      </g>
      <text
        x={20 * locked}
        y={0}
        dominantBaseline="central"
        textAnchor="middle"
        fontSize={56}
        fill={color === grey ? ink : white}
      >
        {label}
      </text>
    </g>
  );
}

function TypePlate({ value, color, literal }: { value: string; color: string; literal: number }) {
  return (
    <g>
      <rect x={-100} y={-36} width={200} height={72} rx={16} fill={topGrey} />
      <g
        fontFamily="JetBrains Mono, Noto Sans JP"
        fontSize={40}
        textAnchor="middle"
        dominantBaseline="central"
        style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
      >
        <text opacity={1 - literal} fill={violet}>
          string
        </text>
        <text opacity={literal} fill={color}>
          {`"${value}"`}
        </text>
      </g>
    </g>
  );
}

export default function ShelfPlates({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  const pace = (index: number) => {
    const beat = beats[index];
    return beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / 2.2) : 1;
  };
  const progress = (index: number, start: number, end: number) =>
    interpolate(at(index), [start * pace(index), end * pace(index)], [0, 1], clamp);
  // 登場も文の長さに合わせて縮め、バウンドせず0.3秒相当で等倍にします。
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

  const opening = enter(0);
  const picture = enter(0, 0.4);
  const encyclopedia = enter(0, 0.8);
  const types = enter(1);
  const magazine = enter(2);
  // 待機中の「雑誌」を上へ避けてから「絵本」を水平→下へ運びます。
  const magazineLift = progress(2, 0.3, 0.5) - progress(2, 1.15, 1.35);
  const pictureOut = progress(2, 0.5, 0.9);
  const pictureDown = progress(2, 0.9, 1.15);
  const magazineIn = progress(2, 1.35, 1.95);
  const magazineOut = progress(3, 0, 0.45);
  const magazineReturnLift = progress(3, 0.45, 0.65) - progress(3, 1.3, 1.5);
  const pictureUp = progress(3, 0.65, 0.85);
  const pictureBack = progress(3, 0.85, 1.3);
  const literal = progress(3, 1.55, 2.05);
  const locked = enter(4);
  const approach = progress(4, 0.35, 0.95);
  const recoil = progress(4, 1.15, 1.5);
  const rejected = enter(4, 1.05) * (1 - progress(5, 0, 0.25));
  const highlight = enter(5, 0.3);
  const pictureX = 792 - 542 * pictureOut + 542 * pictureBack;
  const pictureY = 270 + 170 * pictureDown - 170 * pictureUp;
  const magazineX = 250 + 542 * magazineIn - 542 * magazineOut + 215 * approach - 24 * recoil;
  const magazineY = 270 - 130 * (magazineLift + magazineReturnLift);

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {/* y=960以降は字幕用。背景の床や壁は置きません。 */}
      <g opacity={opening} transform={`${enterTransform(960, 545, opening)} translate(-960 -545)`}>
        <rect x={610} y={330} width={700} height={430} rx={20} fill={grey} />
        <rect x={640} y={360} width={305} height={330} rx={12} fill={topGrey} />
        <rect x={975} y={360} width={305} height={330} rx={12} fill={topGrey} />
        {books.map((book) => (
          <rect
            key={book.x}
            x={book.x}
            y={690 - book.height}
            width={book.width}
            height={book.height}
            rx={8}
            fill={book.color}
          />
        ))}
        <rect x={640} y={705} width={640} height={45} rx={12} fill={white} />
        <g
          fontFamily="JetBrains Mono"
          fontSize={40}
          textAnchor="middle"
          dominantBaseline="central"
          style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
        >
          <text x={960} y={727.5} opacity={1 - literal}>
            SHELVES
          </text>
          <text x={960} y={727.5} opacity={literal} xmlSpace="preserve">
            <tspan>SHELVES </tspan>
            <tspan fill={violet}>as const</tspan>
          </text>
        </g>
      </g>

      <g opacity={picture} transform={enterTransform(pictureX, pictureY, picture)}>
        <ShelfPlate label="絵本" color={blue} locked={locked} />
      </g>
      <g opacity={encyclopedia} transform={enterTransform(1127, 270, encyclopedia)}>
        <ShelfPlate label="図鑑" color={violet} locked={locked} />
      </g>
      <g opacity={magazine} transform={enterTransform(magazineX, magazineY, magazine)}>
        <ShelfPlate label="雑誌" color={grey} />
      </g>

      <g opacity={types} transform={enterTransform(792, 150, types)}>
        <TypePlate value="絵本" color={blue} literal={literal} />
      </g>
      <g opacity={types} transform={enterTransform(1127, 150, types)}>
        <TypePlate value="図鑑" color={violet} literal={literal} />
      </g>
      <g opacity={types} transform={`${enterTransform(960, 845, types)} translate(-960 -845)`}>
        <rect x={480} y={800} width={960} height={90} rx={18} fill={topGrey} />
        <text x={512} y={845} fontSize={36} dominantBaseline="central">
          型
        </text>
        <g
          fontFamily="JetBrains Mono, Noto Sans JP"
          fontSize={44}
          dominantBaseline="central"
          style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
        >
          <text x={592} y={845} opacity={1 - literal}>
            string[]
          </text>
          <text x={592} y={845} opacity={literal} xmlSpace="preserve">
            <tspan fill={violet}>readonly</tspan>
            <tspan>{" ["}</tspan>
            <tspan fill={blue}>{'"絵本"'}</tspan>
            <tspan>{", "}</tspan>
            <tspan fill={violet}>{'"図鑑"'}</tspan>
            <tspan>{"]"}</tspan>
          </text>
        </g>
      </g>

      {/* 説明の右端はx=585。本棚の左端x=610との間を空けます。 */}
      <g opacity={rejected} transform={enterTransform(425, 400, rejected)}>
        <path d="M-26 -26 L26 26 M26 -26 L-26 26" fill="none" stroke={pink} strokeWidth={8} />
        <text y={86} textAnchor="middle" fontSize={40}>
          掛け替えられない
        </text>
      </g>
      <g opacity={highlight} transform={enterTransform(960, 845, highlight)}>
        <rect
          x={-480}
          y={-45}
          width={960}
          height={90}
          rx={18}
          fill="none"
          stroke={pink}
          strokeWidth={4}
        />
      </g>
    </svg>
  );
}
