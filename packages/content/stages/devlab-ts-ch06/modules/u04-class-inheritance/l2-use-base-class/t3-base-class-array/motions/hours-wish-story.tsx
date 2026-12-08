// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「図書室の閉館時刻は、通常は 17 時、週末は 18 時です。」天板の上に札 2 枚 (青の枠「通常 17 時」、紫の枠「週末 18 時」)。
// 1 「通常と週末は、別のクラスの値です。」札の中に付箋 DeskHours (青)・WeekendHours (紫) が貼られる。
// 2 「この二つを、一つの一覧に並べたいと思います。」右に「閉館時刻の一覧」の枠 (破線のマス 2 つ)。
// 3 「どう書けばよいでしょうか。」右端にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 青の札 [320,445,420,200]、紫の札 [780,445,420,200]、文字「通常 17 時」「週末 18 時」 [340,469,380,90]・[800,469,380,90]。
// 1: 0 に 付箋 DeskHours [405,569,250,52]・WeekendHours [815,569,320,52] (札の下寄り)。
// 2: 1 に 一覧の枠 [1250,445,350,200] (破線)、見出し [1260,457,330,44]、破線のマス [1290,540,120,90]・[1440,540,120,90]。
// 3: 2 に「?」 [1700,330,200,240]。

import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";

const blue = "#2563EB";
const violet = "#8330C7";
const pink = "#E62F9A";
const ink = "#0E0E10";
const mono = "JetBrains Mono";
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

function Sticker({
  x,
  width,
  color,
  name,
  p,
}: {
  x: number;
  width: number;
  color: string;
  name: string;
  p: number;
}) {
  return (
    <div
      style={{
        ...position({ x, y: 569, width, height: 52 }),
        ...center,
        borderRadius: 6,
        background: color,
        color: "#fff",
        fontFamily: mono,
        fontSize: 32,
        fontWeight: 700,
        fontVariantLigatures: "none",
        opacity: Math.min(1, p * 1.5),
        transform: `rotate(-3deg) scale(${0.94 + 0.06 * Math.min(1, p)})`,
      }}
    >
      {name}
    </div>
  );
}

export default function HoursWishStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = beatClock(beats, [1.5, 1.5, 1.5, 1.5]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);

  const cards = easeOut(progress(0, 0.1, 0.5));
  const stickers = easeOut(progress(1, 0.2, 0.5));
  const list = easeOut(progress(2, 0.2, 0.5));
  const question = easeOut(progress(3, 0.3, 0.4));
  const dashed = {
    boxSizing: "border-box",
    border: "4px dashed #9A9AA4",
    borderRadius: 10,
  } as const;

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img src={desk} alt="" style={position({ x: 0, y: 0, width: 1920, height: 960 })} />
      <HoursCard x={320} color={blue} text="通常 17 時" p={cards} />
      <HoursCard x={780} color={violet} text="週末 18 時" p={cards} />
      <Sticker x={405} width={250} color={blue} name="DeskHours" p={stickers} />
      <Sticker x={815} width={320} color={violet} name="WeekendHours" p={stickers} />
      <div
        style={{
          ...position({ x: 1250, y: 445, width: 350, height: 200 }),
          ...pop(list),
          boxSizing: "border-box",
          border: `4px dashed ${pink}`,
          borderRadius: 14,
          backgroundColor: "#FFFFFF",
        }}
      >
        <div
          style={{
            ...position({ x: 6, y: 8, width: 330, height: 44 }),
            ...center,
            color: ink,
            fontFamily: japanese,
            fontSize: 30,
            fontWeight: 700,
          }}
        >
          閉館時刻の一覧
        </div>
        <div style={{ ...position({ x: 36, y: 91, width: 120, height: 90 }), ...dashed }} />
        <div style={{ ...position({ x: 186, y: 91, width: 120, height: 90 }), ...dashed }} />
      </div>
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
