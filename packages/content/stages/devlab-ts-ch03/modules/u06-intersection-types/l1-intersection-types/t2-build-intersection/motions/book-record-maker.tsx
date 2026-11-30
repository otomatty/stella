// 通常の文だけを数えます。term・dialog の文は共通処理が重ねて表示します。
// 0: 戻り値の型と灰色の空の窓を持つ登録機、題名と棚の札が待つ入力トレイを出します。
// 1: title と shelf の窓をピンクの枠で囲みます。
// 2: 枠を消し、題名の札を機械の上から title の窓の (805, 603) へ運び、0.85倍にします。
// 3: 右に✕と「返せない」を出し、空の shelf の窓をピンクの枠で囲みます。
// 4: ✕・説明・枠を消し、棚の札を機械の上から shelf の窓の (1190, 603) へ運び、0.85倍にします。
// 5: 窓の札を残し、入力トレイを消しながら、札が付いた本を x=1400 より右だけに見せて出します。
// 6: 本と札を残し、両方の窓をピンクの枠で囲み、右に「両方そろえて返す」を出します。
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
const mono = "JetBrains Mono";
// 等幅の text すべてに付け、記号を合字にしません。
const monoStyle = {
  fontVariantLigatures: "none",
  fontFeatureSettings: '"liga" 0, "calt" 0',
} as const;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const enterTransform = (x: number, y: number, amount: number) =>
  `translate(${x} ${y}) scale(${0.94 + 0.06 * amount})`;

function Book() {
  return (
    <g>
      <rect x={-120} y={-160} width={240} height={320} rx={18} fill={blue} />
      <rect x={-114} y={-150} width={6} height={300} rx={3} fill={white} />
      <rect x={-100} y={-110} width={200} height={90} rx={10} fill={white} />
      <text y={-52} textAnchor="middle" fontFamily="Noto Sans JP" fontSize={38} fill={ink}>
        海の図鑑
      </text>
      <rect x={-60} y={70} width={120} height={70} rx={10} fill={violet} />
      <text
        y={122}
        textAnchor="middle"
        fontFamily={mono}
        style={monoStyle}
        fontSize={48}
        textLength={3 * 28.8}
        lengthAdjust="spacingAndGlyphs"
        fill={white}
      >
        A-3
      </text>
    </g>
  );
}

function TitleSlip() {
  return (
    <g>
      <rect x={-120} y={-50} width={240} height={100} rx={10} fill={white} />
      <text y={14} textAnchor="middle" fontFamily="Noto Sans JP" fontSize={40} fill={ink}>
        海の図鑑
      </text>
    </g>
  );
}

function ShelfTag() {
  return (
    <g>
      <rect x={-80} y={-45} width={160} height={90} rx={10} fill={violet} />
      <text
        y={17}
        textAnchor="middle"
        fontFamily={mono}
        style={monoStyle}
        fontSize={48}
        textLength={3 * 28.8}
        lengthAdjust="spacingAndGlyphs"
        fill={white}
      >
        A-3
      </text>
    </g>
  );
}

export default function BookRecordMaker({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  // 短い読み上げでも、次の文が始まる前に札と本を運び終えます。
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
  const windows = enter(1) * (1 - progress(2, 0, 0.25));
  const titleIn = progress(2, 0.2, 1.2);
  const unreturnable = enter(3) * (1 - progress(4, 0, 0.25));
  const shelfIn = progress(4, 0.2, 1.2);
  const bookOut = progress(5, 0, 1);
  const trayOpacity = 1 - progress(5, 0, 0.4);
  const both = enter(6);
  const titleX = interpolate(titleIn, [0, 1], [270, 805]);
  const titleY = interpolate(titleIn, [0, 0.5, 1], [450, 290, 603]);
  const shelfX = interpolate(shelfIn, [0, 1], [270, 1190]);
  const shelfY = interpolate(shelfIn, [0, 0.5, 1], [640, 290, 603]);
  const titleScale = interpolate(titleIn, [0, 1], [1, 0.85]);
  const shelfScale = interpolate(shelfIn, [0, 1], [1, 0.85]);
  const bookX = interpolate(bookOut, [0, 1], [1270, 1660]);

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {/* y=960以降は字幕用に空けます。 */}
      <defs>
        <clipPath id="book-record-maker-output">
          <rect x={1400} y={0} width={520} height={960} />
        </clipPath>
      </defs>
      <g opacity={opening} transform={`${enterTransform(960, 500, opening)} translate(-960 -500)`}>
        {/* 本は機械より下の層に置き、右側面より右だけを切り抜いて見せます。 */}
        <g clipPath="url(#book-record-maker-output)">
          <g transform={`translate(${bookX} 560)`}>
            <Book />
          </g>
        </g>
        <rect x={100} y={330} width={340} height={440} rx={24} fill={grey} opacity={trayOpacity} />

        {/* 上面・右側面・前面を、単色の三面で描きます。 */}
        <path d="M520 420 L580 340 H1400 L1340 420 Z" fill={topGrey} />
        <path d="M1340 420 L1400 340 V720 L1340 800 Z" fill={sideGrey} />
        <rect x={520} y={420} width={820} height={380} rx={24} fill={grey} />

        <rect x={550} y={440} width={760} height={76} rx={12} fill={white} />
        <text x={574} y={490} fontFamily="Noto Sans JP" fontSize={32} fill={ink}>
          戻り値の型
        </text>
        <g fontFamily={mono} fontSize={40} xmlSpace="preserve">
          <text
            x={758}
            y={492}
            style={monoStyle}
            textLength={144}
            lengthAdjust="spacingAndGlyphs"
            fill={violet}
          >
            Titled
          </text>
          <text
            x={926}
            y={492}
            style={monoStyle}
            textLength={24}
            lengthAdjust="spacingAndGlyphs"
            fill={ink}
          >
            &amp;
          </text>
          <text
            x={974}
            y={492}
            style={monoStyle}
            textLength={168}
            lengthAdjust="spacingAndGlyphs"
            fill={blue}
          >
            Shelved
          </text>
        </g>

        <rect x={550} y={536} width={370} height={134} rx={12} fill={sideGrey} />
        <rect x={940} y={536} width={370} height={134} rx={12} fill={sideGrey} />
        <text
          x={574}
          y={580}
          fontFamily={mono}
          style={monoStyle}
          fontSize={32}
          textLength={96}
          lengthAdjust="spacingAndGlyphs"
        >
          title
        </text>
        <text
          x={964}
          y={580}
          fontFamily={mono}
          style={monoStyle}
          fontSize={32}
          textLength={96}
          lengthAdjust="spacingAndGlyphs"
        >
          shelf
        </text>

        <rect x={550} y={688} width={760} height={52} rx={12} fill={white} />
        <text
          x={930}
          y={727}
          textAnchor="middle"
          fontFamily={mono}
          style={monoStyle}
          fontSize={40}
          textLength={264}
          lengthAdjust="spacingAndGlyphs"
        >
          catalogBook
        </text>

        <g opacity={Math.max(windows, both)}>
          <rect
            x={542}
            y={528}
            width={386}
            height={150}
            rx={18}
            fill="none"
            stroke={pink}
            strokeWidth={4}
          />
          <rect
            x={932}
            y={528}
            width={386}
            height={150}
            rx={18}
            fill="none"
            stroke={pink}
            strokeWidth={4}
          />
        </g>
        <rect
          x={932}
          y={528}
          width={386}
          height={150}
          rx={18}
          fill="none"
          stroke={pink}
          strokeWidth={4}
          opacity={unreturnable}
        />
        <g opacity={unreturnable} transform={enterTransform(1660, 520, unreturnable)}>
          <path d="M-40 -40 L40 40 M40 -40 L-40 40" fill="none" stroke={pink} strokeWidth={8} />
          <text y={100} textAnchor="middle" fontSize={44} fill={ink}>
            返せない
          </text>
        </g>

        {/* 札は同じ部品を運び、窓に入ったあともその位置に残します。 */}
        <g transform={`translate(${titleX} ${titleY}) scale(${titleScale})`}>
          <TitleSlip />
        </g>
        <g transform={`translate(${shelfX} ${shelfY}) scale(${shelfScale})`}>
          <ShelfTag />
        </g>

        <g opacity={both} transform={enterTransform(1660, 800, both)}>
          <text textAnchor="middle" fontSize={44} fill={ink}>
            両方そろえて返す
          </text>
        </g>
      </g>
    </svg>
  );
}
