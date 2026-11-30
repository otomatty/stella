// 0: 左の棚札3枚、中央の確認の窓口、上の受け皿、右の大文字にする機械を出す。
// 1: null をピンクの枠で囲み、右に「登録しない」を出す。
// 2: 枠を undefined へ移し、「未入力」を足す。「登録しない」は残す。
// 3: 枠と説明を消し、undefined を窓口から機械の入口の上へ通して✕を出す。
// 4: ✕を消して undefined を左へ戻し、条件の2行目を左から書き足す。
// 5: null、undefined の順に窓口へ通し、上の受け皿へ0.6倍で横に並べる。
// 6: "e-2" だけを窓口から機械へ通し、下の出口から "E-2" の札を出す。
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const blue = "#2563EB";
const violet = "#8330C7";
const grey = "#DDDDE2";
const topGrey = "#EEEEF1";
const sideGrey = "#B8B8C2";
const ink = "#0E0E10";
const white = "#FFFFFF";
const pink = "#E62F9A";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const monoStyle = {
  fontVariantLigatures: "none",
  fontFeatureSettings: '"liga" 0, "calt" 0',
} as const;
const enterTransform = (x: number, y: number, amount: number) =>
  `translate(${x} ${y}) scale(${0.94 + 0.06 * amount})`;

// 時間の割合、中心x、中心y、倍率。経路も現在のコマだけで求めます。
type Stop = readonly [number, number, number, number];
const passRoute: readonly Stop[] = [
  [0, 220, 500, 1],
  [0.2, 550, 500, 1],
  [0.28, 550, 536, 1],
  [0.52, 980, 536, 1],
  [0.72, 1150, 330, 1],
  [1, 1650, 330, 1],
];
const nullReturnRoute: readonly Stop[] = [
  [0, 220, 260, 1],
  [0.2, 550, 260, 1],
  [0.4, 550, 536, 1],
  [0.65, 980, 536, 1],
  [1, 930, 140, 0.6],
];
const undefinedReturnRoute: readonly Stop[] = [
  [0, 220, 500, 1],
  [0.2, 550, 500, 1],
  [0.3, 550, 536, 1],
  [0.65, 980, 536, 1],
  [1, 1160, 140, 0.6],
];
const stringRoute: readonly Stop[] = [
  [0, 220, 780, 1],
  [0.15, 550, 780, 1],
  [0.3, 550, 536, 1],
  [0.48, 980, 536, 1],
  [0.65, 1150, 330, 1],
  [0.83, 1650, 330, 1],
  [1, 1650, 560, 1],
];

function travel(amount: number, stops: readonly Stop[]) {
  const times = stops.map(([time]) => time);
  const x = interpolate(
    amount,
    times,
    stops.map((stop) => stop[1]),
    clamp,
  );
  const y = interpolate(
    amount,
    times,
    stops.map((stop) => stop[2]),
    clamp,
  );
  const scale = interpolate(
    amount,
    times,
    stops.map((stop) => stop[3]),
    clamp,
  );
  return `translate(${x} ${y}) scale(${scale})`;
}

function ShelfTag({
  value,
  color,
  fontSize = value === "undefined" ? 42 : 56,
}: {
  value: string;
  color: string;
  fontSize?: number;
}) {
  return (
    <g>
      <rect x={-160} y={-70} width={320} height={140} rx={22} fill={color} />
      <circle cx={-132} cy={0} r={10} fill={white} />
      {/* undefinedは受け皿へ入るとき38pxに。0.6倍後の左右余白は41.64px/27.24px。 */}
      <text
        x={12}
        y={fontSize * 0.35}
        textAnchor="middle"
        fontFamily="JetBrains Mono"
        fontSize={fontSize}
        textLength={value.length * fontSize * 0.6}
        lengthAdjust="spacingAndGlyphs"
        style={monoStyle}
        fill={color === grey ? ink : white}
      >
        {value}
      </text>
    </g>
  );
}

export default function ShelfCodeDesk({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  // 次の文までの時間と読み上げの長さの短い方に、2.2秒の動きを収めます。
  const pace = (index: number) => {
    const beat = beats[index];
    if (!beat) return 1;
    const next = beats[index + 1]?.start ?? beat.end;
    return Math.min(1, Math.max(0.001, Math.min(beat.end, next) - beat.start) / 2.2);
  };
  const progress = (index: number, start: number, end: number) =>
    interpolate(at(index), [start * pace(index), end * pace(index)], [0, 1], clamp);
  const enter = (index: number, delay = 0) => {
    const elapsed = at(index) / pace(index) - delay;
    if (elapsed < 0) return 0;
    if (elapsed >= 0.6) return 1;
    return Math.min(
      1,
      spring({
        frame: elapsed * fps,
        fps,
        config: { damping: 24, overshootClamping: true },
      }),
    );
  };

  const opening = enter(0);
  const clearNotes = 1 - progress(3, 0, 0.12);
  const nullNote = enter(1) * clearNotes;
  const undefinedNote = enter(2) * clearNotes;
  const highlight = enter(1) * clearNotes;
  const highlightY = interpolate(progress(2, 0, 0.3), [0, 1], [260, 500]);
  const rejected = enter(3, 1.55) * (1 - progress(4, 0, 0.15));
  const secondLine = enter(4, 0.25);
  const secondLineWidth = progress(4, 0.25, 1.05);
  const nullPose = travel(progress(5, 0, 0.95), nullReturnRoute);
  const undefinedReturn = progress(5, 1.05, 2.05);
  const undefinedFontSize = interpolate(undefinedReturn, [0, 0.65, 1], [42, 42, 38], clamp);
  const undefinedPose =
    at(5) >= 0
      ? travel(undefinedReturn, undefinedReturnRoute)
      : travel(at(4) >= 0 ? 1 - progress(4, 0, 1.05) : progress(3, 0.15, 1.5), passRoute);
  const stringPose = travel(progress(6, 0, 1.5), stringRoute);
  const printed = progress(6, 1.55, 2.1);
  const printEnter = enter(6, 1.55);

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
        {/* 窓口の三面、受け皿の前面、機械の入口より下に入った札を隠します。 */}
        <clipPath id="shelf-code-desk-tags">
          <path
            d="M40 40 H1880 V940 H40 Z M660 400 H1240 L1300 450 V700 H720 L660 650 Z M790 210 H1310 V260 H790 Z M1400 448 H1880 V940 H1400 Z"
            fillRule="evenodd"
            clipRule="evenodd"
          />
        </clipPath>
        <clipPath id="shelf-code-desk-condition">
          <rect x={774} y={548} width={480 * secondLineWidth} height={46} />
        </clipPath>
        <clipPath id="shelf-code-desk-output">
          <rect x={1460} y={716} width={320} height={224} />
        </clipPath>
      </defs>

      <g opacity={opening} transform={`${enterTransform(960, 480, opening)} translate(-960 -480)`}>
        {/* 中央の箱は左側面に差し込み口を置きます。机・床・壁は描きません。 */}
        <path d="M660 400 H1240 L1300 450 H720 Z" fill={topGrey} />
        <path d="M660 400 L720 450 V700 L660 650 Z" fill={sideGrey} />
        <rect x={720} y={450} width={580} height={250} rx={24} fill={grey} />
        <path d="M681 456 L695 468 V616 L681 604 Z" fill={ink} />
        <rect x={746} y={474} width={528} height={132} rx={12} fill={white} />
        {/* 2行目は26字×30px×0.6=468px。左右28px/32px、clipPathにはさらに12px。 */}
        <g fontFamily="JetBrains Mono" fontSize={30} style={monoStyle}>
          <text x={774} y={524} textLength={324} lengthAdjust="spacingAndGlyphs">
            shelfCode === null
          </text>
          <g clipPath="url(#shelf-code-desk-condition)">
            <g
              opacity={secondLine}
              transform={`${enterTransform(774, 576, secondLine)} translate(-774 -576)`}
            >
              <text x={774} y={580} textLength={468} lengthAdjust="spacingAndGlyphs">
                || shelfCode === undefined
              </text>
            </g>
          </g>
        </g>
        <text x={1010} y={662} textAnchor="middle" fontSize={38}>
          確認の窓口
        </text>

        {/* 受け皿は札の下端182pxと上面190pxの間に8px空けます。 */}
        <text x={1050} y={80} textAnchor="middle" fontSize={36}>
          返す
        </text>
        <path d="M790 210 L814 190 H1334 L1310 210 Z" fill={topGrey} />
        <path d="M1310 210 L1334 190 V240 L1310 260 Z" fill={sideGrey} />
        <rect x={790} y={210} width={520} height={50} rx={10} fill={grey} />
        <text
          x={842}
          y={246}
          fontFamily="JetBrains Mono"
          fontSize={32}
          style={monoStyle}
          fill={blue}
        >
          return
        </text>
        <text x={1030} y={246} fontSize={32}>
          コードなし
        </text>

        {/* 右の機械。入口の上で札を止め、出口から出る札は別のclipPathで描きます。 */}
        <path d="M1440 480 L1500 420 H1860 L1800 480 Z" fill={topGrey} />
        <path d="M1800 480 L1860 420 V660 L1800 720 Z" fill={sideGrey} />
        <rect x={1440} y={480} width={360} height={240} rx={24} fill={grey} />
        <rect x={1490} y={440} width={320} height={16} rx={8} fill={ink} />
        <rect x={1464} y={500} width={312} height={76} rx={12} fill={white} />
        {/* 12字×34px×0.6=244.8px。パネルの左右に33.6px。 */}
        <text
          x={1620}
          y={550}
          textAnchor="middle"
          fontFamily="JetBrains Mono"
          fontSize={34}
          style={monoStyle}
        >
          toUpperCase()
        </text>
        <text x={1620} y={640} textAnchor="middle" fontSize={36}>
          大文字にする機械
        </text>
        <rect x={1452} y={680} width={336} height={36} rx={12} fill={sideGrey} />
        <rect x={1460} y={696} width={320} height={20} rx={10} fill={ink} />

        <g clipPath="url(#shelf-code-desk-tags)">
          <g transform={nullPose}>
            <ShelfTag value="null" color={sideGrey} />
          </g>
          <g transform={undefinedPose}>
            <ShelfTag value="undefined" color={grey} fontSize={undefinedFontSize} />
          </g>
          <g transform={stringPose}>
            <ShelfTag value={'"e-2"'} color={violet} />
          </g>
        </g>
        <g clipPath="url(#shelf-code-desk-output)">
          <g opacity={printEnter} transform={enterTransform(1620, 620 + printed * 220, printEnter)}>
            <ShelfTag value={'"E-2"'} color={violet} />
          </g>
        </g>

        <g opacity={highlight} transform={enterTransform(220, highlightY, highlight)}>
          <rect
            x={-170}
            y={-80}
            width={340}
            height={160}
            rx={28}
            fill="none"
            stroke={pink}
            strokeWidth={6}
          />
        </g>
        <g opacity={nullNote} transform={enterTransform(415, 273, nullNote)}>
          <text fontSize={36}>登録しない</text>
        </g>
        <g opacity={undefinedNote} transform={enterTransform(415, 513, undefinedNote)}>
          <text fontSize={36}>未入力</text>
        </g>
        <g opacity={rejected} transform={enterTransform(1650, 150, rejected)}>
          <path d="M-24 -24 L24 24 M24 -24 L-24 24" fill="none" stroke={pink} strokeWidth={8} />
          <text y={80} textAnchor="middle" fontSize={36}>
            文字列ではない
          </text>
        </g>
      </g>
    </svg>
  );
}
