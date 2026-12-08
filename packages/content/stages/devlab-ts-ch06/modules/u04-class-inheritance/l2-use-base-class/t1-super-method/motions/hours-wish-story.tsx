// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「町の図書室の通常の閉館時刻は 17 時です。」天板の上に青の枠の札「通常 17 時」が出る。
// 1 「週末は、通常より 1 時間延ばしたいと思います。」紫の枠の札「週末 ? 時」が出て、青の札から紫の札へピンクの矢印「+1 時間」が伸びる。
// 2 「通常の時刻が変わったら、週末の時刻も一緒に変わるようにします。」青の札の下に灰の札「変わることがある」。紫の札を白で塗ったピンクの破線の枠が囲む。
// 3 「週末の閉館時刻は、どう書けばよいでしょうか。」破線の枠が灰色に戻り、右端にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 青の札 [330,445,420,200]、文字「通常 17 時」 [350,469,380,90]。
// 1: 0 に 紫の札 [1050,445,420,200]、文字「週末 ? 時」 [1070,469,380,90]、矢印 [770,545]→[1030,545]、文字「+1 時間」 [770,480,260,44]。
// 2: 1 に 灰の札 [350,572,380,56]、紫の札を囲む破線の枠 [1032,427,456,236] (白で塗る)。
// 3: 2 の枠が灰色。「?」 [1700,330,200,240]。

import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";

const blue = "#2563EB";
const violet = "#8330C7";
const pink = "#E62F9A";
const ink = "#0E0E10";
const grey = "#DDDDE2";
const japanese = "Noto Sans JP";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const easeOut = (p: number) => 1 - (1 - p) ** 3;

type Rect = { x: number; y: number; width: number; height: number };
const position = ({ x, y, width, height }: Rect) =>
  ({ position: "absolute", left: x, top: y, width, height }) as const;
const center = { display: "grid", placeItems: "center", lineHeight: 1 } as const;
const pop = (p: number) => ({
  opacity: Math.min(1, p * 1.5),
  transform: `scale(${0.94 + 0.06 * Math.min(1, p)})`,
});

function HoursCard({ x, color, text, p }: { x: number; color: string; text: string; p: number }) {
  return (
    <div
      style={{
        ...position({ x, y: 445, width: 420, height: 200 }),
        ...pop(p),
        boxSizing: "border-box",
        borderRadius: 14,
        background: "#fff",
        border: `5px solid ${color}`,
      }}
    >
      <div
        style={{
          ...position({ x: 15, y: 19, width: 380, height: 90 }),
          ...center,
          color: ink,
          fontFamily: japanese,
          fontSize: 64,
          fontWeight: 700,
        }}
      >
        {text}
      </div>
    </div>
  );
}

export default function HoursWishStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = beatClock(beats, [1.5, 1.5, 1.5, 1.5]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);

  const blueCard = easeOut(progress(0, 0.1, 0.5));
  const violetCard = easeOut(progress(1, 0.1, 0.5));
  const arrow = easeOut(progress(1, 0.4, 0.5));
  const note = easeOut(progress(2, 0.1, 0.5));
  const frameIn = easeOut(progress(2, 0.3, 0.5));
  const frameGrey = progress(3, 0, 0.3);
  const question = easeOut(progress(3, 0.3, 0.4));

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img src={desk} alt="" style={position({ x: 0, y: 0, width: 1920, height: 960 })} />
      <div
        style={{
          ...position({ x: 1032, y: 427, width: 456, height: 236 }),
          ...pop(frameIn),
          boxSizing: "border-box",
          border: `5px dashed ${frameGrey > 0.5 ? grey : pink}`,
          borderRadius: 20,
          backgroundColor: "#FFFFFF",
        }}
      />
      <HoursCard x={330} color={blue} text="通常 17 時" p={blueCard} />
      <HoursCard x={1050} color={violet} text="週末 ? 時" p={violetCard} />
      <div
        style={{
          ...position({ x: 350, y: 572, width: 380, height: 56 }),
          ...center,
          ...pop(note),
          borderRadius: 10,
          background: grey,
          color: ink,
          fontFamily: japanese,
          fontSize: 32,
          fontWeight: 700,
        }}
      >
        変わることがある
      </div>
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", left: 0, top: 0 }}
        role="img"
        aria-label="青の札から紫の札への矢印"
      >
        <title>青の札から紫の札への矢印</title>
        <g opacity={arrow}>
          <path
            d="M770 545 L1030 545 M1012 533 L1030 545 L1012 557"
            fill="none"
            stroke={pink}
            strokeWidth={8}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x={900}
            y={502}
            fontSize={40}
            fontWeight={700}
            fill={pink}
            textAnchor="middle"
            dominantBaseline="central"
            fontFamily={japanese}
          >
            +1 時間
          </text>
        </g>
      </svg>
      <div
        style={{
          ...position({ x: 1700, y: 330, width: 200, height: 240 }),
          ...center,
          color: pink,
          fontFamily: japanese,
          fontSize: 220,
          fontWeight: 700,
          ...pop(question),
        }}
      >
        ?
      </div>
    </div>
  );
}
