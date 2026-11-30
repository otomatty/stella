// 通常の文だけを数えます。term・dialog の文は共通処理が重ねて表示します。
// 0: book: Titled の案内機と左で待つ本を出し、shelf のシャッターは閉じておきます。
// 1: シャッターに✕と「読めない」を出し、shelf の窓をピンクの枠で囲みます。
// 2: ✕・説明・枠を消し、型のパネルに & Shelved を左から広げて書き足します。
// 3: シャッターを上へ巻き上げ、空の shelf の窓を見せます。
// 4: 本を持ち上げて口へ運び、差し込み終わると窓に「海の図鑑」と A-3 を出します。
// 5: 排出口から「海の図鑑 / A-3」の案内票を下へ送り出します。
// 6: 案内票を残し、両方の窓をピンクの枠で囲み、右に「両方を読める」を出します。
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

function GuideSlip() {
  return (
    <g>
      {/* 灰色の紙と32pxの折れた角。下端の切り口はy=65〜75です。 */}
      <path
        d="M-300 -75 H268 L300 -43 V75 L270 65 L240 75 L210 65 L180 75 L150 65 L120 75 L90 65 L60 75 L30 65 L0 75 L-30 65 L-60 75 L-90 65 L-120 75 L-150 65 L-180 75 L-210 65 L-240 75 L-270 65 L-300 75 Z"
        fill={grey}
      />
      <path d="M268 -75 V-43 H300 Z" fill={white} />
      <text y={-22} textAnchor="middle" fontSize={36} fill={ink}>
        案内票
      </text>
      <text
        y={46}
        textAnchor="middle"
        fontFamily="JetBrains Mono, Noto Sans JP"
        style={monoStyle}
        fontSize={48}
        textLength={4 * 48 + 6 * 28.8}
        lengthAdjust="spacingAndGlyphs"
        fill={violet}
      >
        海の図鑑 / A-3
      </text>
    </g>
  );
}

export default function BookGuideReader({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  // 短い読み上げでも、次の文が始まる前に本を通し終えます。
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
  const unreadable = enter(1) * (1 - progress(2, 0, 0.25));
  const intersection = enter(2);
  const shutter = 1 - progress(3, 0, 0.8);
  const bookLift = progress(4, 0, 0.35);
  const bookApproach = progress(4, 0.35, 0.8);
  const bookIn = progress(4, 0.85, 1.5);
  const values = progress(4, 1.5, 1.9);
  const print = progress(5, 0, 0.9);
  const both = enter(6);
  const bookX = interpolate(bookApproach, [0, 1], [310, 950]);
  const bookY = interpolate(bookLift, [0, 1], [560, 200]) + bookIn * 340;

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {/* y=960以降は字幕用。案内票の下端は945pxです。 */}
      <defs>
        <clipPath id="book-guide-reader-book-path">
          <path d="M0 0 H1920 V378 H500 V960 H0 Z" />
        </clipPath>
        <clipPath id="book-guide-reader-intersection">
          <rect x={880} y={440} width={230 * intersection} height={76} />
        </clipPath>
        <clipPath id="book-guide-reader-shutter">
          <rect x={940} y={536} width={370} height={134 * shutter} rx={12} />
        </clipPath>
        <clipPath id="book-guide-reader-output">
          <rect x={620} y={792} width={620} height={160} />
        </clipPath>
      </defs>

      <g opacity={opening} transform={`${enterTransform(960, 500, opening)} translate(-960 -500)`}>
        {/* 上面・右側面・前面を、単色の三面で描きます。 */}
        <path d="M520 420 L580 340 H1400 L1340 420 Z" fill={topGrey} />
        <path d="M1340 420 L1400 340 V720 L1340 800 Z" fill={sideGrey} />
        <rect x={520} y={420} width={820} height={380} rx={24} fill={grey} />
        <rect x={800} y={368} width={300} height={20} rx={10} fill={ink} />

        <rect x={550} y={440} width={760} height={76} rx={12} fill={white} />
        <g fontFamily={mono} fontSize={40} xmlSpace="preserve">
          <text x={574} y={492} style={monoStyle} textLength={120} lengthAdjust="spacingAndGlyphs">
            book:
          </text>
          <text
            x={718}
            y={492}
            style={monoStyle}
            textLength={144}
            lengthAdjust="spacingAndGlyphs"
            fill={violet}
          >
            Titled
          </text>
          <g clipPath="url(#book-guide-reader-intersection)" opacity={intersection}>
            <g transform={`translate(${16 * (1 - intersection)} 0)`}>
              <text
                x={886}
                y={492}
                style={monoStyle}
                textLength={24}
                lengthAdjust="spacingAndGlyphs"
                fill={ink}
              >
                &amp;
              </text>
              <text
                x={934}
                y={492}
                style={monoStyle}
                textLength={168}
                lengthAdjust="spacingAndGlyphs"
                fill={blue}
              >
                Shelved
              </text>
            </g>
          </g>
        </g>

        <rect x={550} y={536} width={370} height={134} rx={12} fill={white} />
        <rect x={940} y={536} width={370} height={134} rx={12} fill={white} />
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
        <g opacity={values}>
          <text x={574} y={648} fontFamily="Noto Sans JP" fontSize={52}>
            海の図鑑
          </text>
          <text
            x={964}
            y={648}
            fontFamily={mono}
            style={monoStyle}
            fontSize={56}
            textLength={3 * 33.6}
            lengthAdjust="spacingAndGlyphs"
            fill={violet}
          >
            A-3
          </text>
        </g>

        {/* 上端を固定して高さを縮め、印もシャッターの範囲で切り抜きます。 */}
        <g clipPath="url(#book-guide-reader-shutter)">
          <rect x={940} y={536} width={370} height={134 * shutter} rx={12} fill={sideGrey} />
          <g opacity={unreadable}>
            <path
              d="M984 577 L1036 629 M1036 577 L984 629"
              fill="none"
              stroke={pink}
              strokeWidth={8}
            />
            <text x={1060} y={618} fontSize={44}>
              読めない
            </text>
          </g>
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
          opacity={unreadable}
        />

        <rect x={550} y={688} width={760} height={52} rx={12} fill={white} />
        <text
          x={930}
          y={727}
          textAnchor="middle"
          fontFamily={mono}
          style={monoStyle}
          fontSize={40}
          textLength={288}
          lengthAdjust="spacingAndGlyphs"
        >
          bookLocation
        </text>
        <rect x={600} y={752} width={660} height={36} rx={14} fill={sideGrey} />
        <rect x={610} y={770} width={640} height={22} rx={11} fill={ink} />

        <g clipPath="url(#book-guide-reader-output)">
          <g transform={`translate(930 ${710 + print * 160})`}>
            <GuideSlip />
          </g>
        </g>
        <g clipPath="url(#book-guide-reader-book-path)">
          <g transform={`translate(${bookX} ${bookY})`}>
            <Book />
          </g>
        </g>

        <g opacity={both}>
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
          <g transform={enterTransform(1660, 615, both)}>
            <text textAnchor="middle" fontSize={44}>
              両方を読める
            </text>
          </g>
        </g>
      </g>
    </svg>
  );
}
