// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「図書室では、ブースごとに部屋番号を記録します。」天板の上にブースの札が出る (上の段「部屋番号」、下の段「定員」、値は空欄)。上の段が青の枠で強調される。
// 1 「グループ用のブースには、定員も記録したいと思います。」青の枠が消え、下の段が紫の枠で強調される。札の右に白で塗ったピンクの破線の枠「R2・4 人」。
// 2 「部屋番号は親のクラス、定員は子のクラスで設定します。」紫の枠が消える。上の段の左に青の付箋 BoothUse、下の段の左に紫の付箋 GroupBooth。
// 3 「どちらを先に設定すればよいでしょうか。」右端にピンクの「?」 (白い地なし)。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 札 [660,440,580,205] (下端は天板の上端 645)、上の段「部屋番号」 [684,462,220,60]、下の段「定員」 [684,565,220,60]、値の空欄 [940,456,276,70]・[940,559,276,70]。
// 1: 下の段の紫の枠 [668,545,564,92]。破線の枠 [1300,495,340,150]、文字「R2・4 人」。
// 2: 付箋 BoothUse [370,461,250,60]、付箋 GroupBooth [330,563,290,60]。
// 3: 「?」 [1700,330,200,240]。

import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";
import { blue, Canvas, Chip, japanese, pink, popGroup, violet } from "./booth-parts";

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
const label = {
  color: "#0E0E10",
  fontFamily: japanese,
  fontSize: 44,
  fontWeight: 700,
} as const;

export default function BoothWishStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatClock(beats, [1.5, 1.8, 1.8, 1.5]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [at(beat, start), at(beat, start + duration)], [0, 1], clamp);

  const card = easeOut(progress(0, 0, 0.5));
  const frameBlue = Math.max(0, progress(0, 0.3, 0.6) - progress(1, 0, 0.3));
  const frameViolet = Math.max(0, progress(1, 0.3, 0.6) - progress(2, 0, 0.3));
  const wish = easeOut(progress(1, 0.4, 0.5));
  const chips = easeOut(progress(2, 0.2, 0.5));
  const question = easeOut(progress(3, 0.3, 0.4));

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img src={desk} alt="" style={position({ x: 0, y: 0, width: 1920, height: 960 })} />
      <div
        style={{
          ...position({ x: 660, y: 440, width: 580, height: 205 }),
          ...pop(card),
          boxSizing: "border-box",
          borderRadius: 14,
          background: "#fff",
          border: "3px solid #9A9AA4",
        }}
      >
        <div
          style={{
            ...position({ x: 21, y: 19, width: 220, height: 60 }),
            ...center,
            justifyItems: "start",
            ...label,
          }}
        >
          部屋番号
        </div>
        <div
          style={{
            ...position({ x: 21, y: 122, width: 220, height: 60 }),
            ...center,
            justifyItems: "start",
            ...label,
          }}
        >
          定員
        </div>
        <div
          style={{
            ...position({ x: 277, y: 13, width: 276, height: 70 }),
            boxSizing: "border-box",
            borderRadius: 10,
            background: "#F1F1F4",
            border: "3px solid #DDDDE2",
          }}
        />
        <div
          style={{
            ...position({ x: 277, y: 116, width: 276, height: 70 }),
            boxSizing: "border-box",
            borderRadius: 10,
            background: "#F1F1F4",
            border: "3px solid #DDDDE2",
          }}
        />
      </div>
      <div
        style={{
          ...position({ x: 668, y: 448, width: 564, height: 92 }),
          boxSizing: "border-box",
          border: `5px solid ${blue}`,
          borderRadius: 12,
          opacity: frameBlue,
        }}
      />
      <div
        style={{
          ...position({ x: 668, y: 545, width: 564, height: 92 }),
          boxSizing: "border-box",
          border: `5px solid ${violet}`,
          borderRadius: 12,
          opacity: frameViolet,
        }}
      />
      <div
        style={{
          ...position({ x: 1300, y: 495, width: 340, height: 150 }),
          ...center,
          ...pop(wish),
          boxSizing: "border-box",
          borderRadius: 14,
          background: "#fff",
          border: `5px dashed ${pink}`,
          color: "#0E0E10",
          fontFamily: japanese,
          fontSize: 48,
          fontWeight: 700,
        }}
      >
        R2・4 人
      </div>
      <div style={{ position: "absolute", left: 0, top: 0 }}>
        <Canvas clear>
          <Chip x={370} y={461} w={250} name="BoothUse" color={blue} p={chips} />
          <Chip x={330} y={563} w={290} name="GroupBooth" color={violet} p={chips} />
          <text
            x={1800}
            y={450}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={220}
            fontWeight={700}
            fontFamily={japanese}
            fill={pink}
            style={popGroup(question, 1800, 450)}
          >
            ?
          </text>
        </Canvas>
      </div>
    </div>
  );
}
