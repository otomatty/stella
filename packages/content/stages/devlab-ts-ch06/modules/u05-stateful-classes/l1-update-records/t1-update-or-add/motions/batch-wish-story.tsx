// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「返却表に、棚ごとの返却冊数を記録します。」見出し行だけの返却表が天板に出て、青の付箋 rows が貼られる。
// 1 「棚 A3 の本が、先に 2 冊、あとで 3 冊返ってきます。」表の右に、伝票「A3 2 冊」「A3 3 冊」が順に出る。
// 2 「同じ棚の分は、一行にまとめたいと思います。」表に行「A3 5 冊」が薄く出て、ピンクの破線の枠で囲む。
// 3 「記録するメソッドは、どう書けばよいでしょうか。」右端にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 返却表 [360,530,440,115] (見出し行 [360,530,440,55])、青の付箋 rows [380,446,200,68]。
// 1: 0 に伝票 [930,555,220,90]、[1180,555,220,90]。
// 2: 1 に 薄い行 [360,585,440,60] (地は白、文字だけ薄い灰)、ピンクの破線の枠 [352,577,456,76]。
// 3: 2 に「?」 [1700,330,200,260] (白い地なし)。

import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";

type Rect = { x: number; y: number; width: number; height: number };

const blue = "#2563EB";
const pink = "#E62F9A";
const ink = "#0E0E10";
const mono = "JetBrains Mono";
const japanese = "Noto Sans JP";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const easeOut = (progress: number) => 1 - (1 - progress) ** 3;
const center = { display: "grid", placeItems: "center", lineHeight: 1 } as const;
const monoStyle = { fontVariantLigatures: "none" } as const;

const head: Rect = { x: 360, y: 530, width: 440, height: 55 };
const body: Rect = { x: 360, y: 585, width: 440, height: 60 };
const slips: Rect[] = [
  { x: 930, y: 555, width: 220, height: 90 },
  { x: 1180, y: 555, width: 220, height: 90 },
];

function position({ x, y, width, height }: Rect) {
  return { position: "absolute", left: x, top: y, width, height } as const;
}

const pop = (p: number) => ({
  opacity: Math.min(1, p * 1.5),
  transform: `scale(${0.94 + 0.06 * Math.min(1, p)})`,
});

function Cells({
  rect,
  left,
  right,
  head,
  color = ink,
}: {
  rect: Rect;
  left: string;
  right: string;
  head?: boolean;
  color?: string;
}) {
  const cell = (x: number, text: string, face: string) => (
    <div
      style={{
        ...position({ x, y: rect.y, width: rect.width / 2, height: rect.height }),
        ...center,
        boxSizing: "border-box",
        border: "2px solid #9A9AA4",
        background: head ? "#F1F1F3" : "#FFFFFF",
        color,
        fontFamily: face,
        fontSize: 32,
        fontWeight: 700,
        ...monoStyle,
      }}
    >
      {text}
    </div>
  );
  const face = japanese;
  return (
    <>
      {cell(rect.x, left, face)}
      {cell(rect.x + rect.width / 2, right, face)}
    </>
  );
}

export default function BatchWishStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = beatClock(beats, [1.5, 2.5, 1.5, 1.5]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);

  const table = easeOut(progress(0, 0, 0.4));
  const note = easeOut(progress(0, 0.7, 0.4));
  const slip = [easeOut(progress(1, 0.2, 0.4)), easeOut(progress(1, 1.2, 0.4))];
  const wish = easeOut(progress(2, 0, 0.4));
  const frameIn = progress(2, 0.3, 0.4);
  const question = easeOut(progress(3, 0, 0.4));

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img src={desk} alt="" style={position({ x: 0, y: 0, width: 1920, height: 960 })} />
      <div style={pop(table)}>
        <Cells rect={head} left="棚" right="冊数" head />
      </div>
      <div style={pop(wish)}>
        <Cells rect={body} left="A3" right="5 冊" color="#B5B5BD" />
      </div>
      <div
        style={{
          ...position({ x: 380, y: 446, width: 200, height: 68 }),
          ...center,
          borderRadius: 8,
          background: blue,
          color: "#fff",
          fontFamily: mono,
          fontSize: 38,
          fontWeight: 700,
          ...monoStyle,
          opacity: Math.min(1, note * 1.5),
          transform: `rotate(-3deg) scale(${0.94 + 0.06 * note})`,
        }}
      >
        rows
      </div>
      {slips.map((rect, i) => (
        <div
          key={rect.x}
          style={{
            ...position(rect),
            ...center,
            ...pop(slip[i]),
            boxSizing: "border-box",
            borderRadius: 8,
            background: "#fff",
            border: "2px solid #9A9AA4",
            color: ink,
            fontFamily: japanese,
            fontSize: 36,
            fontWeight: 700,
          }}
        >
          {i === 0 ? "A3 2 冊" : "A3 3 冊"}
        </div>
      ))}
      <div
        style={{
          ...position({ x: 352, y: 577, width: 456, height: 76 }),
          border: `4px dashed ${pink}`,
          borderRadius: 14,
          boxSizing: "border-box",
          opacity: frameIn,
        }}
      />
      <div
        style={{
          ...position({ x: 1700, y: 330, width: 200, height: 260 }),
          ...center,
          color: pink,
          fontFamily: japanese,
          fontSize: 220,
          fontWeight: 700,
          opacity: Math.min(1, question * 1.5),
          transform: `scale(${0.94 + 0.06 * question})`,
        }}
      >
        ?
      </div>
    </div>
  );
}
