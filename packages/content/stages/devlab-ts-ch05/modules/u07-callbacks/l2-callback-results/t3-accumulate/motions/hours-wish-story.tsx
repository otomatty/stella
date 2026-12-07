// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「受付の机に、日ごとの開館時間の記録があります。」左に紙「開館時間の記録」が出る。「1 日目」「2 日目」の行だけで、時間は空欄。
// 1 「最初の日は 3 時間、次の日は 4 時間開館しました。」1 行目に「3 時間」、少し遅れて 2 行目に「4 時間」が入る。
// 2 「二日分の開館時間の合計を出したいと思います。」紙の右に看板「合計」とピンクの破線の枠が出る。枠の中に薄い字で「7 時間」。
// 3 「前の日までの合計を、次の日にどう引き継げばよいでしょうか。」紙と枠の間にピンクの「?」を出す。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 紙 [60,170,640,470]、見出し [80,190,600,80]、行 [100,300,560,140]・[100,470,560,140]。
// 1: 0 に「3 時間」 [330,300,330,140]、「4 時間」 [330,470,330,140]。
// 2: 1 に看板 [1280,220,480,100]、破線の枠 [1280,350,480,170] (中に薄い「7 時間」)。
// 3: 2 に「?」 [830,300,240,260]。

import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";

type Rect = { x: number; y: number; width: number; height: number };

const ink = "#0E0E10";
const pink = "#E62F9A";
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

function Hours({ value, size }: { value: number; size: number }) {
  return (
    <span
      style={{ fontFamily: mono, fontSize: size, fontWeight: 700, fontVariantLigatures: "none" }}
    >
      {value}
      <span style={{ fontFamily: japanese, fontSize: size * 0.6, marginLeft: 12 }}>時間</span>
    </span>
  );
}

function Row({ y, label, value, show }: { y: number; label: string; value: number; show: number }) {
  return (
    <>
      <div
        style={{
          ...position({ x: 100, y, width: 220, height: 140 }),
          ...center,
          justifyItems: "start",
          color: ink,
          fontFamily: japanese,
          fontSize: 44,
          fontWeight: 700,
        }}
      >
        {label}
      </div>
      <div
        style={{
          ...position({ x: 330, y, width: 330, height: 140 }),
          ...center,
          justifyItems: "end",
          color: ink,
          opacity: show,
          transform: `translateY(${20 * (1 - show)}px)`,
        }}
      >
        <Hours value={value} size={80} />
      </div>
      <div
        style={{
          ...position({ x: 100, y: y + 140, width: 560, height: 0 }),
          borderTop: "2px solid #DDDDE2",
        }}
      />
    </>
  );
}

export default function HoursWishStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = beatClock(beats, [0.6, 1.4, 1.2, 0.8]);
  const progress = (beat: number, start: number, duration: number) =>
    easeOut(
      interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp),
    );

  const sheet = progress(0, 0, 0.4);
  const first = progress(1, 0, 0.4);
  const second = progress(1, 0.6, 0.4);
  const sign = progress(2, 0, 0.4);
  const wish = progress(2, 0.5, 0.4);
  const question = progress(3, 0, 0.4);

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img src={desk} alt="" style={position({ x: 0, y: 0, width: 1920, height: 960 })} />
      <div
        style={{
          ...position({ x: 60, y: 170, width: 640, height: 470 }),
          ...paper,
          opacity: sheet,
        }}
      >
        <div
          style={{
            ...position({ x: 20, y: 20, width: 600, height: 80 }),
            ...center,
            color: ink,
            fontFamily: japanese,
            fontSize: 48,
            fontWeight: 700,
          }}
        >
          開館時間の記録
        </div>
      </div>
      <div style={{ opacity: sheet }}>
        <Row y={300} label="1 日目" value={3} show={first} />
        <Row y={470} label="2 日目" value={4} show={second} />
      </div>
      <div
        style={{
          ...position({ x: 1280, y: 220, width: 480, height: 100 }),
          ...center,
          borderRadius: 16,
          background: ink,
          color: "#fff",
          fontFamily: japanese,
          fontSize: 60,
          fontWeight: 700,
          opacity: sign,
        }}
      >
        合計
      </div>
      <div
        style={{
          ...position({ x: 1280, y: 350, width: 480, height: 170 }),
          ...center,
          boxSizing: "border-box",
          border: `4px dashed ${pink}`,
          borderRadius: 14,
          color: ink,
          opacity: wish,
        }}
      >
        <span style={{ opacity: 0.35 }}>
          <Hours value={7} size={80} />
        </span>
      </div>
      <div
        style={{
          ...position({ x: 830, y: 300, width: 240, height: 260 }),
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
