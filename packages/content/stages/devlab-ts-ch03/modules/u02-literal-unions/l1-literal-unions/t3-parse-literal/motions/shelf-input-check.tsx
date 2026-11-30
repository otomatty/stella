// 通常の読み上げ文だけを数えます。term・dialog は共通処理が表示します。
// 0: 入力欄に図鑑を一文字ずつ打ち、stringの札が付いた紙片を出します。
// 1: 本棚と名札を順に出し、絵本との≠、図鑑との=を示して一致した二枚を囲みます。
// 2: 紙片と型の札を色替えし、Shelfの紙片を受け皿へ運びます。
// 3: 先の紙片と印を消し、雑誌を入力して三つの候補と順に比べます。
// 4: 紙片を消し、受け皿のundefinedと枠を出します。
import { interpolate, interpolateColors, spring, useCurrentFrame, useVideoConfig } from "remotion";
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
// shelf-return-deskと同じ本の形・配色を、一段の低い本棚に使います。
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

function Bookshelf({ name }: { name: ShelfName }) {
  return (
    <g>
      <rect width={240} height={210} rx={16} fill={grey} />
      <rect x={12} y={184} width={216} height={14} fill={sideGrey} />
      {bookShapes[name].map(([x, width, height], index) => (
        <rect
          key={x}
          x={x}
          y={184 - height}
          width={width}
          height={height}
          rx={3}
          fill={[blue, violet, sideGrey][index % 3]}
        />
      ))}
    </g>
  );
}

function Slip({
  value,
  narrowed,
  highlight,
}: {
  value: string;
  narrowed: number;
  highlight: number;
}) {
  return (
    <g>
      <rect
        x={-120}
        y={-55}
        width={240}
        height={110}
        rx={18}
        fill={interpolateColors(narrowed, [0, 1], [grey, blue])}
      />
      <text
        {...mono}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={44}
        fill={interpolateColors(narrowed, [0, 1], [ink, white])}
      >
        {value}
      </text>
      <rect
        x={-70}
        y={-115}
        width={140}
        height={48}
        rx={10}
        fill={interpolateColors(narrowed, [0, 1], [ink, violet])}
      />
      <text
        {...mono}
        y={-91}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={28}
        fill={white}
      >
        {narrowed < 0.5 ? "string" : "Shelf"}
      </text>
      <rect
        x={-126}
        y={-61}
        width={252}
        height={122}
        rx={22}
        fill="none"
        stroke={pink}
        strokeWidth={4}
        opacity={highlight}
      />
    </g>
  );
}

export default function ShelfInputCheck({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  const pace = (index: number) => {
    const beat = beats[index];
    // 雑誌を入力して三回比べる文には3.2秒を割り当てます。
    return beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / (index === 3 ? 3.2 : 2.2)) : 1;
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
  const firstText = "図鑑".slice(0, Math.floor(progress(0, 0.2, 0.7) * 2));
  const nextText = "雑誌".slice(0, Math.floor(progress(3, 0.2, 0.7) * 2));
  const clearing = progress(3, 0, 0.15);
  const inputText = at(3) < 0.15 * pace(3) ? firstText : nextText;
  const inputOpacity = at(3) < 0.15 * pace(3) ? 1 - clearing : 1;
  const firstMove = progress(1, 0.4, 0.9);
  const secondMove = progress(1, 1.2, 1.7);
  const firstMismatch = progress(1, 0.9, 1.05);
  const match = progress(1, 1.7, 1.9);
  const matchedFrame = match * (1 - progress(2, 0.4, 0.55));
  const narrowed = progress(2, 0, 0.4);
  const returned = progress(2, 0.6, 1.6);
  const firstFade = 1 - progress(3, 0, 0.2);
  const firstX = 350 + 450 * firstMove + 300 * secondMove + 630 * returned;
  // 入力欄を抜けるx=710までは水平に運び、型の札が入力欄に重なるのを避けます。
  const approachY = (move: number) => 540 - 70 * interpolate(move, [0.8, 1], [0, 1], clamp);
  const firstY = approachY(firstMove) + 50 * returned;
  const otherX =
    350 + 450 * progress(3, 0.9, 1.4) + 300 * progress(3, 1.65, 2.1) + 300 * progress(3, 2.3, 2.75);
  const otherY = approachY(progress(3, 0.9, 1.4));
  const otherShow = progress(3, 0.75, 0.85) * (1 - progress(4, 0, 0.3));
  const undefinedShow = enter(4, 0.35);
  const mismatchTimes = [1.4, 2.1, 2.75];

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {/* すべての物をy=940より上に収め、字幕の領域を空けます。 */}
      <g opacity={opening} transform={`${enterTransform(350, 265, opening)} translate(-350 -265)`}>
        <rect x={80} y={140} width={540} height={250} rx={20} fill={topGrey} />
        <text x={112} y={200} fontSize={36}>
          棚の呼び名
        </text>
        <rect x={110} y={230} width={480} height={120} rx={12} fill={white} />
        <text x={140} y={290} dominantBaseline="central" fontSize={56} opacity={inputOpacity}>
          {inputText}
        </text>
        <rect x={150 + inputText.length * 56} y={260} width={4} height={60} fill={ink} />
      </g>
      {(["絵本", "図鑑", "小説"] as const).map((name, index) => {
        const show = enter(1, index * 0.15);
        const x = 800 + index * 300;
        return (
          <g key={name}>
            <g opacity={show} transform={enterTransform(x, 638, show)}>
              <g transform="translate(-120 52)">
                <Bookshelf name={name} />
              </g>
              <rect x={-100} y={-32} width={200} height={64} rx={12} fill={grey} />
              <text {...mono} textAnchor="middle" dominantBaseline="central" fontSize={40}>
                {`"${name}"`}
              </text>
            </g>
            {index === 1 && (
              <rect
                x={x - 106}
                y={600}
                width={212}
                height={76}
                rx={16}
                fill="none"
                stroke={pink}
                strokeWidth={4}
                opacity={matchedFrame}
              />
            )}
            {index < 2 && (
              <text
                x={x}
                y={565}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={56}
                fill={index === 0 ? "#6E6E78" : pink}
                opacity={(index === 0 ? firstMismatch : match) * firstFade}
              >
                {index === 0 ? "≠" : "="}
              </text>
            )}
            <text
              x={x}
              y={565}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={56}
              fill="#6E6E78"
              opacity={progress(3, mismatchTimes[index], mismatchTimes[index] + 0.15)}
            >
              ≠
            </text>
          </g>
        );
      })}
      <g opacity={enter(2)}>
        <rect x={1600} y={380} width={260} height={210} rx={20} fill={topGrey} />
        <text x={1730} y={360} textAnchor="middle" fontSize={36}>
          返す値
        </text>
      </g>
      <g opacity={progress(0, 0.75, 1) * firstFade} transform={`translate(${firstX} ${firstY})`}>
        <Slip value={'"図鑑"'} narrowed={narrowed} highlight={matchedFrame} />
      </g>
      <g opacity={otherShow} transform={`translate(${otherX} ${otherY})`}>
        <Slip value={'"雑誌"'} narrowed={0} highlight={0} />
      </g>
      <g opacity={undefinedShow}>
        <text
          {...mono}
          x={1730}
          y={485}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={44}
        >
          undefined
        </text>
        <rect
          x={1600}
          y={380}
          width={260}
          height={210}
          rx={20}
          fill="none"
          stroke={pink}
          strokeWidth={4}
        />
      </g>
    </svg>
  );
}
