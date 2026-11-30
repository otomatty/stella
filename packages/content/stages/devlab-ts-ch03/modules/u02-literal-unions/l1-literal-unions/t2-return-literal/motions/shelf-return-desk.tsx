// 通常の読み上げ文だけを数えます。term・dialog は共通処理が表示します。
// 0: 機械・本棚・本を出し、戻り値の型と三つの棚の名札を囲みます。
// 1: trueの本を持ち上げて差し込み、"図鑑" の札を飛ばして棚に本を足します。
// 2: falseの本も差し込み、"小説" の札を飛ばして棚に細い本を足します。
// 3: 絵本の名札を囲み、その上に「返さない」を出します。
// 4: 返した二枚の札を囲み、「どれかを返せばよい」を出します。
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
const mono = {
  fontFamily: "JetBrains Mono, Noto Sans JP",
  style: { fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' },
} as const;

type ShelfName = "絵本" | "図鑑" | "小説";
// 各段の左端・幅・高さを固定し、コマによる本の形の変化を防ぎます。
const bookShapes: Record<ShelfName, readonly (readonly [number, number, number])[]> = {
  絵本: [
    [16, 40, 84],
    [64, 48, 96],
    [120, 42, 80],
    [170, 46, 90],
  ],
  図鑑: [
    [12, 44, 112],
    [60, 46, 125],
    [110, 44, 118],
    [158, 56, 110],
  ],
  小説: [
    [16, 22, 98],
    [46, 26, 112],
    [80, 24, 104],
    [112, 28, 115],
    [148, 22, 95],
  ],
};

function Bookshelf({
  name,
  added,
  highlight,
}: {
  name: ShelfName;
  added: number;
  highlight: number;
}) {
  return (
    <g>
      <rect width={240} height={330} rx={16} fill={grey} />
      <rect x={20} y={-80} width={200} height={64} rx={12} fill={grey} />
      <text x={120} y={-48} textAnchor="middle" dominantBaseline="central" fontSize={40}>
        {name}
      </text>
      <rect
        x={20}
        y={-80}
        width={200}
        height={64}
        rx={12}
        fill="none"
        stroke={pink}
        strokeWidth={4}
        opacity={highlight}
      />
      {[150, 304].map((bottom, row) => (
        <g key={bottom}>
          <rect x={12} y={bottom} width={216} height={14} fill={sideGrey} />
          {bookShapes[name].map(([x, width, height], index) => {
            // 上段の図鑑は3冊にし、右端に幅60pxの空きを残します。
            if (row === 0 && name === "図鑑" && index === 3) return null;
            return (
              <rect
                key={x}
                x={x}
                y={bottom - height}
                width={width}
                height={height}
                rx={3}
                fill={[blue, violet, sideGrey][(index + row) % 3]}
              />
            );
          })}
        </g>
      ))}
      {name !== "絵本" && (
        <rect
          x={name === "図鑑" ? 174 : 194}
          y={name === "図鑑" ? 30 : 42}
          width={name === "図鑑" ? 48 : 26}
          height={name === "図鑑" ? 120 : 108}
          rx={3}
          fill={name === "図鑑" ? blue : violet}
          opacity={added}
        />
      )}
    </g>
  );
}

function Book({ illustrated }: { illustrated: boolean }) {
  return (
    <g>
      <rect x={-80} y={-110} width={160} height={220} rx={10} fill={illustrated ? blue : violet} />
      <rect x={-60} y={-174} width={120} height={52} rx={10} fill={ink} />
      <text
        {...mono}
        y={-148}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={30}
        fill={white}
      >
        {illustrated ? "true" : "false"}
      </text>
      {illustrated ? (
        <g fill={white}>
          <circle cx={-25} cy={-44} r={26} />
          <path d="M-56 64 L10 -4 L60 64 Z" />
        </g>
      ) : (
        <g fill={white}>
          {[-50, -6, 38].map((y) => (
            <rect key={y} x={-52} y={y} width={104} height={12} rx={6} />
          ))}
        </g>
      )}
    </g>
  );
}

function ReturnCard({
  value,
  color,
  highlight,
}: {
  value: string;
  color: string;
  highlight: number;
}) {
  return (
    <g>
      <rect x={-100} y={-36} width={200} height={72} rx={16} fill={color} />
      <text {...mono} textAnchor="middle" dominantBaseline="central" fontSize={40} fill={white}>
        {value}
      </text>
      <rect
        x={-106}
        y={-42}
        width={212}
        height={84}
        rx={20}
        fill="none"
        stroke={pink}
        strokeWidth={4}
        opacity={highlight}
      />
    </g>
  );
}

export default function ShelfReturnDesk({ beats }: MotionProps) {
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
  const initialHighlight = enter(0, 0.35) * (at(1) < 0 ? 1 : 0);
  const unused = enter(3) * (1 - progress(4, 0, 0.2));
  const conclusion = enter(4, 0.25);
  const incoming = (index: number, initialY: number) => {
    const lift = progress(index, 0, 0.35);
    const approach = progress(index, 0.35, 0.75);
    const insert = progress(index, 0.75, 1.05);
    // 高さ284pxの本と札を、運ぶ間だけ70%にして上端にも余白を残します。
    const x = 160 + 500 * approach;
    const y = interpolate(lift, [0, 1], [initialY, 140]) + insert * 275;
    return `translate(${x} ${y}) scale(${1 - 0.3 * lift})`;
  };
  const flight = (index: number, endX: number, controlY: number) => {
    const t = progress(index, 1.1, 1.8);
    const x = (1 - t) ** 2 * 930 + 2 * (1 - t) * t * 1100 + t ** 2 * endX;
    const y = (1 - t) ** 2 * 540 + 2 * (1 - t) * t * controlY + t ** 2 * 420;
    return `translate(${x} ${y})`;
  };

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      <defs>
        <clipPath id="shelf-return-book-path">
          <path d="M0 0 H1920 V280 H340 V960 H0 Z" />
        </clipPath>
        {/* 側面の出口から出た札は、機械の右側だけに見せます。 */}
        <clipPath id="shelf-return-output">
          <rect x={960} y={40} width={920} height={900} />
        </clipPath>
      </defs>
      <g opacity={opening} transform={`${enterTransform(660, 470, opening)} translate(-660 -470)`}>
        <path d="M360 330 L420 250 H960 L900 330 Z" fill={topGrey} />
        <path d="M900 330 L960 250 V610 L900 690 Z" fill={sideGrey} />
        <rect x={360} y={330} width={540} height={360} rx={24} fill={grey} />
        <rect x={530} y={280} width={260} height={20} rx={10} fill={ink} />
        <rect x={390} y={354} width={480} height={72} rx={14} fill={white} />
        <text
          {...mono}
          x={630}
          y={390}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={40}
        >
          destinationShelf
        </text>
        <rect x={390} y={446} width={480} height={72} rx={12} fill={white} />
        <text x={414} y={482} dominantBaseline="central" fontSize={36}>
          戻り値の型
        </text>
        <text {...mono} x={706} y={482} dominantBaseline="central" fontSize={40} fill={violet}>
          Shelf
        </text>
        <rect
          x={696}
          y={454}
          width={140}
          height={56}
          rx={10}
          fill="none"
          stroke={pink}
          strokeWidth={4}
          opacity={initialHighlight}
        />
        <path d="M912 520 L948 490 V560 L912 590 Z" fill={ink} />
      </g>
      {(["絵本", "図鑑", "小説"] as const).map((name, index) => (
        <g key={name} opacity={opening} transform={`translate(${1060 + index * 280} 570)`}>
          <Bookshelf
            name={name}
            added={name === "図鑑" ? progress(1, 1.8, 2.05) : progress(2, 1.8, 2.05)}
            highlight={name === "絵本" ? Math.max(initialHighlight, unused) : initialHighlight}
          />
        </g>
      ))}
      <g clipPath="url(#shelf-return-book-path)" opacity={opening}>
        <g transform={incoming(1, 420)}>
          <Book illustrated />
        </g>
        <g transform={incoming(2, 770)}>
          <Book illustrated={false} />
        </g>
      </g>
      <g clipPath="url(#shelf-return-output)">
        <g opacity={progress(1, 1.05, 1.1)} transform={flight(1, 1460, 160)}>
          <ReturnCard value={'"図鑑"'} color={blue} highlight={conclusion} />
        </g>
        {/* 小説の札は高い弧を通り、すでに着いた図鑑の札に重なりません。 */}
        <g opacity={progress(2, 1.05, 1.1)} transform={flight(2, 1740, -220)}>
          <ReturnCard value={'"小説"'} color={violet} highlight={conclusion} />
        </g>
      </g>
      <text
        x={1180}
        y={420}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={36}
        opacity={unused}
      >
        返さない
      </text>
      <text
        x={1460}
        y={330}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={44}
        opacity={conclusion}
      >
        どれかを返せばよい
      </text>
    </svg>
  );
}
