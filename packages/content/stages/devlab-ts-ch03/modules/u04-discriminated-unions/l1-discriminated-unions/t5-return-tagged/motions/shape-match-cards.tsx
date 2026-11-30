import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const blue = "#2563EB";
const violet = "#8330C7";
const grey = "#DDDDE2";
const ink = "#0E0E10";
const pink = "#E62F9A";
const white = "#FFFFFF";
const mono = "JetBrains Mono";
// 等幅の text すべてに付け、合字で記号が変わらないようにします。
const monoStyle = {
  fontVariantLigatures: "none",
  fontFeatureSettings: '"liga" 0, "calt" 0',
} as const;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const appear = (x: number, y: number, amount: number) =>
  `translate(${x} ${y}) scale(${0.94 + 0.06 * amount}) translate(${-x} ${-y})`;

// 1文字28.8pxの等幅48px。板は x=30..(幅-30)、文字は x=60 から書きます。
function Row({
  y,
  width,
  property,
  value,
  color,
}: {
  y: number;
  width: number;
  property: string;
  value: string;
  color: string;
}) {
  const label = `${property}:`;
  return (
    <g>
      <rect x={30} y={y} width={width - 60} height={110} rx={16} fill={white} />
      <text
        x={60}
        y={y + 55}
        dominantBaseline="central"
        fontFamily={mono}
        style={monoStyle}
        fontSize={48}
        fill={ink}
        xmlSpace="preserve"
      >
        <tspan textLength={label.length * 28.8} lengthAdjust="spacingAndGlyphs">
          {label}
        </tspan>
        <tspan
          x={60 + (label.length + 1) * 28.8}
          textLength={value.length * 28.8}
          lengthAdjust="spacingAndGlyphs"
          fill={color}
        >
          {value}
        </tspan>
      </text>
    </g>
  );
}

// 型の形の札。灰色の地に、kind と固有の項目の型を書きます。幅560・高さ370。
function FormCard({ dvd }: { dvd: boolean }) {
  const color = dvd ? violet : blue;
  return (
    <g>
      <rect width={560} height={370} rx={28} fill={grey} />
      <text x={60} y={66} fontSize={44} fill={ink}>
        {dvd ? "DVDの形" : "本の形"}
      </text>
      <Row y={100} width={560} property="kind" value={dvd ? '"dvd"' : '"book"'} color={color} />
      <Row y={230} width={560} property={dvd ? "minutes" : "pages"} value="number" color={color} />
    </g>
  );
}

// 返す記録のカード。4-1-1 の DVD の記録と同じ紫の地です。幅620・高さ380。
function RecordCard({ detail, value }: { detail: string; value: string }) {
  return (
    <g>
      <rect width={620} height={380} rx={28} fill={violet} />
      <text x={60} y={62} fontSize={44} fill={white}>
        返す記録
      </text>
      <Row y={100} width={620} property="kind" value={'"dvd"'} color={violet} />
      <Row y={230} width={620} property={detail} value={value} color={violet} />
    </g>
  );
}

// 板の外側6pxに、線幅4pxの枠。現れるときだけ縮尺を変え、消えるときは不透明度だけです。
function Frame({
  x,
  y,
  width,
  show,
  hide = 0,
}: {
  x: number;
  y: number;
  width: number;
  show: number;
  hide?: number;
}) {
  return (
    <g opacity={show * (1 - hide)} transform={appear(x + width / 2, y + 55, show)}>
      <rect
        x={x - 6}
        y={y - 6}
        width={width + 12}
        height={122}
        rx={22}
        fill="none"
        stroke={pink}
        strokeWidth={4}
      />
    </g>
  );
}

function Check({ x, y, amount }: { x: number; y: number; amount: number }) {
  return (
    <g opacity={amount} transform={appear(x, y, amount)}>
      <path
        d={`M${x - 26} ${y} L${x - 8} ${y + 20} L${x + 28} ${y - 22}`}
        fill="none"
        stroke={blue}
        strokeWidth={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

function Cross({ x, y, amount }: { x: number; y: number; amount: number }) {
  return (
    <g opacity={amount} transform={appear(x, y, amount)}>
      <path
        d={`M${x - 24} ${y - 24} L${x + 24} ${y + 24} M${x + 24} ${y - 24} L${x - 24} ${y + 24}`}
        fill="none"
        stroke={pink}
        strokeWidth={10}
        strokeLinecap="round"
      />
    </g>
  );
}

// 配置。型の形は上の段に左右、返す記録は下の段。DVDの形の真下の列は中心 x=1450。
const bookFormX = 210;
const dvdFormX = 1170;
const formY = 40;
const cardY = 540;
const startX = 650;
const underDvdX = 1140;
const markX = 1070;

// 通常の文だけを数えます。
// 0: 上に本の形・DVDの形、下の中央に kind "dvd"・minutes 80 の返す記録を出す。
// 1: 記録をDVDの形の真下へ運び、両方の kind に枠。本の形を薄くする。
// 2: kind の枠を外し、minutes の行に枠と青いチェック。
// 3: 間に「返せる」とチェックを出す。
// 4: 記録を消し、kind "dvd"・pages 80 の記録を同じ位置に出す。本の形を戻す。
// 5: pages の行に枠と桃色の✕。DVDの形の minutes にも枠。
// 6: 間に「返せない」と✕を出す。
export default function ShapeMatchCards({ beats }: MotionProps) {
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

  const forms = enter(0);
  const first = enter(0, 0.6);
  const move = progress(1, 0, 0.9);
  const kindFrame = enter(1, 0.9);
  const bookDim = progress(1, 0.9, 1.3) * (1 - progress(4, 0, 0.4));
  const kindOff = progress(2, 0, 0.3);
  const minutesFrame = enter(2, 0.3);
  const minutesCheck = enter(2, 0.6);
  const okLabel = enter(3);
  const firstOut = progress(4, 0, 0.4);
  const second = enter(4, 0.5);
  const pagesFrame = enter(5);
  const pagesCross = enter(5, 0.3);
  const formMinutes = enter(5, 0.6);
  const ngLabel = enter(6);

  const firstX = interpolate(move, [0, 1], [startX, underDvdX]);
  const bookOpacity = 1 - 0.65 * bookDim;

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {/* y=960 以降は字幕用。最下のカードの下端は y=920 です。 */}
      <g opacity={forms * bookOpacity} transform={appear(bookFormX + 280, formY + 185, forms)}>
        <g transform={`translate(${bookFormX} ${formY})`}>
          <FormCard dvd={false} />
        </g>
      </g>
      <g opacity={forms} transform={appear(dvdFormX + 280, formY + 185, forms)}>
        <g transform={`translate(${dvdFormX} ${formY})`}>
          <FormCard dvd />
        </g>
      </g>

      {/* 1枚目: kind と minutes がそろった記録。 */}
      <g opacity={first * (1 - firstOut)} transform={appear(firstX + 310, cardY + 190, first)}>
        <g transform={`translate(${firstX} ${cardY})`}>
          <RecordCard detail="minutes" value="80" />
        </g>
      </g>
      {/* 2枚目: kind は dvd なのに pages を持つ記録。 */}
      <g opacity={second} transform={appear(underDvdX + 310, cardY + 190, second)}>
        <g transform={`translate(${underDvdX} ${cardY})`}>
          <RecordCard detail="pages" value="80" />
        </g>
      </g>

      {/* kind の行を、型の形と記録の両方で囲みます。 */}
      <Frame x={dvdFormX + 30} y={formY + 100} width={500} show={kindFrame} hide={kindOff} />
      <Frame x={underDvdX + 30} y={cardY + 100} width={560} show={kindFrame} hide={kindOff} />

      {/* そろう場合: minutes の行。2枚目に替わるときに消えます。 */}
      <g opacity={1 - firstOut}>
        <Frame x={dvdFormX + 30} y={formY + 230} width={500} show={minutesFrame} />
        <Frame x={underDvdX + 30} y={cardY + 230} width={560} show={minutesFrame} />
        <Check x={markX} y={cardY + 285} amount={minutesCheck} />
        <g opacity={okLabel} transform={appear(1450, 470, okLabel)}>
          <Check x={1350} y={462} amount={1} />
          <text x={1400} y={482} fontSize={52} fill={blue}>
            返せる
          </text>
        </g>
      </g>

      {/* 食い違う場合: pages の行。 */}
      <Frame x={underDvdX + 30} y={cardY + 230} width={560} show={pagesFrame} />
      <Cross x={markX} y={cardY + 285} amount={pagesCross} />
      <Frame x={dvdFormX + 30} y={formY + 230} width={500} show={formMinutes} />
      <g opacity={ngLabel} transform={appear(1450, 470, ngLabel)}>
        <Cross x={1340} y={464} amount={1} />
        <text x={1390} y={482} fontSize={52} fill={pink}>
          返せない
        </text>
      </g>
    </svg>
  );
}
