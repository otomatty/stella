// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「図書室で貸出中の資料を数えると、4 点です。」中央に紙「未返却」が出て、大きな「4 点」が出る。
// 1 「資料が一つ戻ったので、窓口で返却を記録します。」紙の左に、看板「返却を記録」が出る。
// 2 「返却を記録したら、次に読む未返却数を 3 点にしたいと思います。」紙の右に、看板「未返却数を読む」が出る。
//   その下に、ピンクの破線の枠で薄い「3 点」が出る。
// 3 「記録と読み出しで同じ数を使うには、どう作ればよいでしょうか。」紙の下にピンクの「?」を出す。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 紙 [740,230,440,300]。
// 1: 0 に看板「返却を記録」 [220,310,420,110]。
// 2: 1 に看板「未返却数を読む」 [1280,310,460,110]、破線の枠と薄い「3 点」 [1340,435,340,170]。
// 3: 2 に「?」 [880,725,160,160]。

import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";
import { pink } from "./returns-parts";

type Rect = { x: number; y: number; width: number; height: number };

const ink = "#0E0E10";
const mono = "JetBrains Mono";
const japanese = "Noto Sans JP";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const easeOut = (progress: number) => 1 - (1 - progress) ** 3;

function position({ x, y, width, height }: Rect) {
  return { position: "absolute", left: x, top: y, width, height } as const;
}

const center = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

function Sign({ rect, label, amount }: { rect: Rect; label: string; amount: number }) {
  return (
    <div
      style={{
        ...position(rect),
        ...center,
        borderRadius: 16,
        background: ink,
        color: "#fff",
        fontFamily: japanese,
        fontSize: 52,
        fontWeight: 700,
        opacity: amount,
        transform: `scale(${0.9 + 0.1 * amount})`,
      }}
    >
      {label}
    </div>
  );
}

export default function ReturnsDeskStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = beatClock(beats, [1.2, 0.6, 1.5, 1.5]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);

  const paper = easeOut(progress(0, 0, 0.4));
  const value = easeOut(progress(0, 0.5, 0.4));
  const record = easeOut(progress(1, 0, 0.4));
  const read = easeOut(progress(2, 0, 0.4));
  const wish = easeOut(progress(2, 0.8, 0.5));
  const question = easeOut(progress(3, 0, 0.4));

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img src={desk} alt="" style={position({ x: 0, y: 0, width: 1920, height: 960 })} />
      <div
        style={{
          ...position({ x: 740, y: 230, width: 440, height: 300 }),
          background: "#fff",
          border: "2px solid #DDDDE2",
          borderRadius: 14,
          boxShadow: "0 10px 24px rgba(14,14,16,0.22)",
          opacity: paper,
        }}
      >
        <div
          style={{
            ...position({ x: 0, y: 30, width: 440, height: 60 }),
            ...center,
            color: ink,
            fontFamily: japanese,
            fontSize: 48,
            fontWeight: 700,
          }}
        >
          未返却
        </div>
        <div
          style={{
            ...position({ x: 0, y: 130, width: 440, height: 120 }),
            ...center,
            color: ink,
            fontFamily: mono,
            fontSize: 96,
            fontWeight: 700,
            fontVariantLigatures: "none",
            opacity: value,
          }}
        >
          4 点
        </div>
      </div>
      <Sign rect={{ x: 220, y: 310, width: 420, height: 110 }} label="返却を記録" amount={record} />
      <Sign
        rect={{ x: 1280, y: 310, width: 460, height: 110 }}
        label="未返却数を読む"
        amount={read}
      />
      <div
        style={{
          ...position({ x: 1340, y: 435, width: 340, height: 170 }),
          ...center,
          boxSizing: "border-box",
          border: `4px dashed ${pink}`,
          borderRadius: 14,
          background: "rgba(255,255,255,0.45)",
          color: ink,
          fontFamily: mono,
          fontSize: 80,
          fontWeight: 700,
          fontVariantLigatures: "none",
          opacity: 0.45 * wish,
        }}
      >
        3 点
      </div>
      <div
        style={{
          ...position({ x: 880, y: 725, width: 160, height: 160 }),
          ...center,
          borderRadius: 32,
          background: "rgba(255,255,255,0.92)",
          color: pink,
          fontFamily: japanese,
          fontSize: 140,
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
