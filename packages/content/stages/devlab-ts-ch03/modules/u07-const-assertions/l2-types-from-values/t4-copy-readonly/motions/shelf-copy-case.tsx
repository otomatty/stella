// 0: 本2冊と錠前のある SHELVES のケースを出します。
// 1: Shelf[] のトレーと「書き換えられる」の印を出します。
// 2: ケースを右へ動かし、見出しの帯より上に✕と「渡せない」を出して元へ戻します。
// 3: 元の本の真上に写し2冊をフェードインさせ、同時に右へ運んで真下のトレーへ下ろし、[...SHELVES] を出します。
// 4: トレーを囲み、下に「新しい配列」を出します。
// 5: トレーの枠とコードを消し、絵本の写しを300px持ち上げて右へ、図鑑の写しを水平に左へ動かして入れ替えます。
// 6: ケースを囲んで「そのまま」を出し、元の並びを見せます。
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

function Book({ label, color }: { label: string; color: string }) {
  return (
    <g>
      <rect x={-90} y={-120} width={180} height={240} rx={16} fill={color} />
      <rect x={-72} y={-104} width={14} height={208} rx={7} fill={white} opacity={0.3} />
      <text y={0} dominantBaseline="central" textAnchor="middle" fontSize={48} fill={white}>
        {label}
      </text>
    </g>
  );
}

export default function ShelfCopyCase({ beats }: MotionProps) {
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
      : Math.min(
          1,
          spring({
            frame: (at(index) - delay * pace(index)) * fps,
            fps,
            config: { damping: 24, overshootClamping: true },
          }),
        );

  const opening = enter(0);
  const tray = enter(1);
  const caseX = 220 * (progress(2, 0.2, 0.9) - progress(2, 1.4, 1.9));
  const rejected = at(3) < 0 ? enter(2, 0.9) : 0;
  const editable = at(3) < 0;
  const spread = at(5) < 0 ? enter(3) : 0;
  const trayOutline = at(5) < 0 ? enter(4) : 0;
  const newArray = enter(4);
  const unchanged = enter(6);
  const copies = enter(3);

  // 帯の上に現れた2冊を同じ速さで右へ運び、置き場所へ真下に下ろします。
  const copyPosition = (sourceX: number, targetX: number) => {
    const carry = progress(3, 0.4, 1.25);
    const lower = progress(3, 1.25, 1.9);
    return {
      x: interpolate(carry, [0, 1], [sourceX, targetX]),
      y: 150 + 430 * lower,
    };
  };
  const pictureCopy = copyPosition(450, 1350);
  const guideCopy = copyPosition(670, 1570);
  const swapLift = progress(5, 0.1, 0.5);
  const swapAcross = progress(5, 0.5, 1.25);
  const swapLower = progress(5, 1.25, 1.8);
  const pictureX = pictureCopy.x + 220 * swapAcross;
  const pictureY = pictureCopy.y - 300 * swapLift + 300 * swapLower;
  const guideX = guideCopy.x - 220 * swapAcross;

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {/* y=960以降は字幕用。ケースは本・錠前・台座ごと動かします。 */}
      <g
        opacity={opening}
        transform={`${enterTransform(560 + caseX, 580, opening)} translate(-560 -580)`}
      >
        <rect x={260} y={360} width={600} height={440} rx={24} fill={grey} />
        <rect x={290} y={390} width={540} height={380} rx={16} fill={topGrey} />
        <rect x={260} y={300} width={600} height={70} rx={16} fill={grey} />
        <text
          x={560}
          y={335}
          dominantBaseline="central"
          textAnchor="middle"
          fontFamily="JetBrains Mono"
          fontSize={48}
          style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
        >
          SHELVES
        </text>
        <rect x={230} y={800} width={660} height={50} rx={12} fill={sideGrey} />
        <g transform="translate(450 580)">
          <Book label="絵本" color={blue} />
        </g>
        <g transform="translate(670 580)">
          <Book label="図鑑" color={violet} />
        </g>
        <path
          d="M840 565 V547 A20 20 0 0 1 880 547 V565"
          fill="none"
          stroke={sideGrey}
          strokeWidth={12}
        />
        <rect x={826} y={565} width={68} height={60} rx={10} fill={ink} />
        <circle cx={860} cy={595} r={8} fill={white} />
      </g>

      <g opacity={tray} transform={`${enterTransform(1460, 580, tray)} translate(-1460 -580)`}>
        <rect x={1160} y={700} width={600} height={60} rx={16} fill={grey} />
        <rect x={1260} y={460} width={180} height={240} rx={16} fill={topGrey} />
        <rect x={1480} y={460} width={180} height={240} rx={16} fill={topGrey} />
        <text
          x={1460}
          y={830}
          textAnchor="middle"
          fontFamily="JetBrains Mono"
          fontSize={48}
          style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
        >
          Shelf[]
        </text>
        {editable && (
          <g>
            <g transform="translate(1460 280)">
              <path
                d="M-70 -12 C-60 -70 40 -70 65 -20 M70 12 C60 70 -40 70 -65 20"
                fill="none"
                stroke={blue}
                strokeWidth={16}
                strokeLinecap="round"
              />
              <path d="M45 -20 L82 -20 L65 8 Z M-45 20 L-82 20 L-65 -8 Z" fill={blue} />
            </g>
            <text x={1460} y={380} textAnchor="middle" fontSize={36}>
              書き換えられる
            </text>
          </g>
        )}
      </g>

      <g opacity={rejected} transform={enterTransform(1030, 130, rejected)}>
        <path d="M-30 -30 L30 30 M30 -30 L-30 30" fill="none" stroke={pink} strokeWidth={8} />
        <text y={80} dominantBaseline="central" textAnchor="middle" fontSize={40}>
          渡せない
        </text>
      </g>

      {at(3) >= 0 && (
        <g opacity={copies}>
          <g transform={enterTransform(pictureX, pictureY, copies)}>
            <Book label="絵本" color={blue} />
          </g>
          <g transform={enterTransform(guideX, guideCopy.y, copies)}>
            <Book label="図鑑" color={violet} />
          </g>
        </g>
      )}
      <g opacity={spread} transform={enterTransform(1010, 930, spread)}>
        <text
          dominantBaseline="central"
          textAnchor="middle"
          fontFamily="JetBrains Mono"
          fontSize={44}
          fill={violet}
          style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
        >
          [...SHELVES]
        </text>
      </g>
      <rect
        x={1150}
        y={430}
        width={620}
        height={345}
        rx={24}
        fill="none"
        stroke={pink}
        strokeWidth={4}
        opacity={trayOutline}
      />
      <g opacity={newArray} transform={enterTransform(1460, 905, newArray)}>
        <text dominantBaseline="central" textAnchor="middle" fontSize={40}>
          新しい配列
        </text>
      </g>
      <g opacity={unchanged}>
        <rect
          x={210}
          y={280}
          width={720}
          height={590}
          rx={24}
          fill="none"
          stroke={pink}
          strokeWidth={4}
        />
        <g transform={enterTransform(560, 930, unchanged)}>
          <text dominantBaseline="central" textAnchor="middle" fontSize={44}>
            そのまま
          </text>
        </g>
      </g>
    </svg>
  );
}
