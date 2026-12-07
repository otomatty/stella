// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「最初に載せる貸出日は 3 日です。」左に日付の札「3 日」が出る。
// 1 「次に載せる貸出日は 7 日です。」その下に日付の札「7 日」が出る。
// 2 「印字を作る処理は stamp 一つです。」中央に道具の札「印字を作る」が出て、紫の付箋 stamp が付く。
// 3 「二つの日付の印字を、一つの控えに並べたいと思います。」右に「控え」の紙が出る。
//   紙の中に、ピンクの破線の枠が 2 つ、薄い字で「貸出3日」「貸出7日」。
// 4 「stamp を使って、どう書けばよいでしょうか。」道具の札と控えの間にピンクの「?」を出す。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 札「3 日」 [60,250,400,150]。
// 1: 0 に札「7 日」 [60,440,400,150]。
// 2: 1 に道具の札 [560,250,420,340]、付箋 stamp [640,440,260,96]。
// 3: 2 に控えの紙 [1300,200,560,430]、破線の枠 [1340,320,480,110]・[1340,460,480,110]。
// 4: 3 に「?」 [1020,330,240,260]。

import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";

type Rect = { x: number; y: number; width: number; height: number };

const ink = "#0E0E10";
const pink = "#E62F9A";
const violet = "#8330C7";
const mono = "JetBrains Mono";
const japanese = "Noto Sans JP";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const easeOut = (progress: number) => 1 - (1 - progress) ** 3;

function position({ x, y, width, height }: Rect) {
  return { position: "absolute", left: x, top: y, width, height } as const;
}

const center = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

const paper = {
  background: "#fff",
  border: "2px solid #DDDDE2",
  borderRadius: 20,
  boxShadow: "0 8px 20px rgba(14,14,16,0.16)",
  boxSizing: "border-box",
} as const;

function DayCard({ rect, day, show }: { rect: Rect; day: number; show: number }) {
  return (
    <div
      style={{
        ...position({ ...rect, y: rect.y + 30 * (1 - show) }),
        ...paper,
        ...center,
        opacity: show,
        color: ink,
        fontFamily: mono,
        fontSize: 80,
        fontWeight: 700,
        fontVariantLigatures: "none",
      }}
    >
      <span>
        {day}
        <span style={{ fontFamily: japanese, fontSize: 56, marginLeft: 16 }}>日</span>
      </span>
    </div>
  );
}

function WishRow({ rect, text, show }: { rect: Rect; text: string; show: number }) {
  return (
    <div
      style={{
        ...position(rect),
        ...center,
        boxSizing: "border-box",
        border: `4px dashed ${pink}`,
        borderRadius: 14,
        color: ink,
        fontFamily: japanese,
        fontSize: 56,
        opacity: show,
        // 文字は薄く、枠はそのまま見せる。
        background: "transparent",
      }}
    >
      <span style={{ opacity: 0.35 }}>{text}</span>
    </div>
  );
}

export default function SlipWishStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // 短い音声でも動きが終わるように、文内の時刻をまとめて縮める。
  const time = beatClock(beats, [0.6, 0.6, 1.2, 1.5, 0.8]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);

  const three = easeOut(progress(0, 0, 0.4));
  const seven = easeOut(progress(1, 0, 0.4));
  const tool = easeOut(progress(2, 0, 0.4));
  const sticker = easeOut(progress(2, 0.4, 0.4));
  const receipt = easeOut(progress(3, 0, 0.4));
  const wish = easeOut(progress(3, 0.5, 0.4));
  const question = easeOut(progress(4, 0, 0.4));

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img src={desk} alt="" style={position({ x: 0, y: 0, width: 1920, height: 960 })} />
      <DayCard rect={{ x: 60, y: 250, width: 400, height: 150 }} day={3} show={three} />
      <DayCard rect={{ x: 60, y: 440, width: 400, height: 150 }} day={7} show={seven} />
      <div
        style={{
          ...position({ x: 560, y: 250, width: 420, height: 340 }),
          ...paper,
          opacity: tool,
        }}
      >
        <div
          style={{
            ...position({ x: 20, y: 30, width: 380, height: 70 }),
            ...center,
            color: ink,
            fontFamily: japanese,
            fontSize: 44,
            fontWeight: 700,
          }}
        >
          印字を作る
        </div>
      </div>
      <div
        style={{
          ...position({ x: 640, y: 440, width: 260, height: 96 }),
          ...center,
          borderRadius: 22,
          background: violet,
          color: "#fff",
          fontFamily: mono,
          fontSize: 56,
          fontWeight: 700,
          fontVariantLigatures: "none",
          opacity: sticker,
          transform: `scale(${0.9 + 0.1 * sticker})`,
        }}
      >
        stamp
      </div>
      <div
        style={{
          ...position({ x: 1300, y: 200, width: 560, height: 430 }),
          ...paper,
          opacity: receipt,
        }}
      >
        <div
          style={{
            ...position({ x: 20, y: 30, width: 520, height: 70 }),
            ...center,
            color: ink,
            fontFamily: japanese,
            fontSize: 48,
            fontWeight: 700,
          }}
        >
          控え
        </div>
      </div>
      <WishRow rect={{ x: 1340, y: 320, width: 480, height: 110 }} text="貸出3日" show={wish} />
      <WishRow rect={{ x: 1340, y: 460, width: 480, height: 110 }} text="貸出7日" show={wish} />
      <div
        style={{
          ...position({ x: 1020, y: 330, width: 240, height: 260 }),
          ...center,
          borderRadius: 40,
          background: "rgba(255,255,255,0.92)",
          color: pink,
          fontFamily: japanese,
          fontSize: 220,
          fontWeight: 700,
          opacity: question,
          transform: `scale(${0.9 + 0.1 * question})`,
        }}
      >
        ?
      </div>
    </div>
  );
}
