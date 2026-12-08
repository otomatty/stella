// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「図書室の貸出には、通常貸出と短期貸出があります。」天板の上に貸出票 2 枚 (青の枠「通常貸出」、紫の枠「短期貸出」)。
// 1 「通常は貸出日に 14 日、短期は 3 日を足して期日を決めます。」票に「+14 日」「+3 日」が出る。
// 2 「貸出日 3 日の本について、二つの期日をまとめて求めたいと思います。」右上に札「貸出日 3 日」。右に「期日の一覧」の枠 (白地、ピンクの破線、灰の破線のマス 2 つ)。
// 3 「どう書けばよいでしょうか。」右端にピンクの「?」が出る (白い地なし)。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 青の票 [320,445,420,200]、紫の票 [780,445,420,200]、文字「通常貸出」「短期貸出」 [340,469,380,80]・[800,469,380,80]。
// 1: 「+14 日」 [340,555,380,70]、「+3 日」 [800,555,380,70]。
// 2: 札「貸出日 3 日」 [1340,330,270,70]、一覧の枠 [1250,445,350,200] (ピンクの破線)、見出し [1260,457,330,44]、破線のマス [1290,540,120,90]・[1440,540,120,90]。
// 3: 「?」 [1700,330,200,240]。

import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";

const blue = "#2563EB";
const violet = "#8330C7";
const pink = "#E62F9A";
const ink = "#0E0E10";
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

function LoanSlip({
  x,
  color,
  name,
  plus,
  p,
  plusP,
}: {
  x: number;
  color: string;
  name: string;
  plus: string;
  p: number;
  plusP: number;
}) {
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
          ...position({ x: 15, y: 19, width: 380, height: 80 }),
          ...center,
          color: ink,
          fontFamily: japanese,
          fontSize: 60,
          fontWeight: 700,
        }}
      >
        {name}
      </div>
      <div
        style={{
          ...position({ x: 15, y: 106, width: 380, height: 70 }),
          ...center,
          color,
          fontFamily: japanese,
          fontSize: 56,
          fontWeight: 700,
          ...pop(plusP),
        }}
      >
        {plus}
      </div>
    </div>
  );
}

export default function LoansWishStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = beatClock(beats, [1.5, 1.8, 1.8, 1.5]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);

  const slips = easeOut(progress(0, 0.1, 0.5));
  const plus = easeOut(progress(1, 0.2, 0.5));
  const date = easeOut(progress(2, 0.1, 0.5));
  const list = easeOut(progress(2, 0.4, 0.5));
  const question = easeOut(progress(3, 0.3, 0.4));
  const dashed = {
    boxSizing: "border-box",
    border: "4px dashed #9A9AA4",
    borderRadius: 10,
  } as const;

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img src={desk} alt="" style={position({ x: 0, y: 0, width: 1920, height: 960 })} />
      <LoanSlip x={320} color={blue} name="通常貸出" plus="+14 日" p={slips} plusP={plus} />
      <LoanSlip x={780} color={violet} name="短期貸出" plus="+3 日" p={slips} plusP={plus} />
      <div
        style={{
          ...position({ x: 1340, y: 330, width: 270, height: 70 }),
          ...pop(date),
          ...center,
          boxSizing: "border-box",
          borderRadius: 10,
          background: ink,
          color: "#fff",
          fontFamily: japanese,
          fontSize: 36,
          fontWeight: 700,
          transform: `rotate(-3deg) scale(${0.94 + 0.06 * Math.min(1, date)})`,
        }}
      >
        貸出日 3 日
      </div>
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
          期日の一覧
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
