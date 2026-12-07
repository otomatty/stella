// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 電卓は 1.2 倍 (480×624) で置く。1.3 倍以上だと天板に乗せたとき上端が画面の外に出るため。
// 0 「電卓は、今までの合計を表示に残します。」電卓が出る。表示は「0」。窓の横に青の付箋 totalHours。
// 1 「足すキーで 0 に 3 を足すと、表示は 3 になります。」左に札「3 時間」。紫のキーがピンクの枠で光り、
//   横に紫の付箋 mergeHours が付く。表示が 0 → 3。
// 2 「表示の 3 に 4 を足すと、表示は 7 になります。」札が「4 時間」に替わる。キーがもう一度光る。表示が 3 → 7。
// 3 「足すたびに、表示が次の計算の始まりになります。」表示の窓をピンクの枠で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 電卓 [910,25,480,624]、窓 [970,97,360,132]、青の付箋 [1400,125,340,76]。
// 1: 0 に札 [140,300,460,150]、紫のキー [1250,541,74,74] とその枠 [1240,531,94,94]、紫の付箋 [1380,547,340,76]。
// 2: 札の中が「4 時間」。
// 3: 窓の枠 [940,67,420,192]。

import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import calculator from "../assets/art/desk-calculator.png";
import desk from "../assets/art/reception-desk.png";

type Rect = { x: number; y: number; width: number; height: number };

const blue = "#2563EB";
const violet = "#8330C7";
const pink = "#E62F9A";
const ink = "#0E0E10";
const mono = "JetBrains Mono";
const japanese = "Noto Sans JP";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const easeOut = (progress: number) => 1 - (1 - progress) ** 3;

const scale = 1.2;
const calc = { x: 910, y: 25, width: 400 * scale, height: 520 * scale };
const at = ({ x, y, width, height }: Rect): Rect => ({
  x: calc.x + x * scale,
  y: calc.y + y * scale,
  width: width * scale,
  height: height * scale,
});
const windowRect = at({ x: 50, y: 60, width: 300, height: 110 });
const keyRect = at({ x: 283, y: 430, width: 62, height: 62 });

function position({ x, y, width, height }: Rect) {
  return { position: "absolute", left: x, top: y, width, height } as const;
}

const center = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

function Note({
  name,
  rect,
  color,
  show,
}: {
  name: string;
  rect: Rect;
  color: string;
  show: number;
}) {
  return (
    <div
      style={{
        ...position(rect),
        ...center,
        borderRadius: 6,
        background: color,
        color: "#fff",
        fontFamily: mono,
        fontSize: 44,
        fontVariantLigatures: "none",
        opacity: Math.min(1, show * 4),
        transform: `rotate(${color === blue ? -3 : 3}deg) scale(${0.9 + 0.1 * show})`,
      }}
    >
      {name}
    </div>
  );
}

function Ring({
  rect,
  pad,
  radius,
  opacity,
}: {
  rect: Rect;
  pad: number;
  radius: number;
  opacity: number;
}) {
  return (
    <div
      style={{
        ...position({
          x: rect.x - pad,
          y: rect.y - pad,
          width: rect.width + 2 * pad,
          height: rect.height + 2 * pad,
        }),
        boxSizing: "border-box",
        border: `5px solid ${pink}`,
        borderRadius: radius,
        opacity,
      }}
    />
  );
}

function Digit({ value, opacity }: { value: number; opacity: number }) {
  return (
    <div
      style={{
        ...position({ ...windowRect, x: windowRect.x, y: windowRect.y }),
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
        boxSizing: "border-box",
        paddingRight: 28,
        color: ink,
        fontFamily: mono,
        fontSize: 108,
        fontWeight: 700,
        fontVariantLigatures: "none",
        lineHeight: 1,
        opacity,
      }}
    >
      {value}
    </div>
  );
}

function SlipCard({ value, opacity }: { value: number; opacity: number }) {
  return (
    <div
      style={{
        ...position({ x: 140, y: 300, width: 460, height: 150 }),
        ...center,
        background: "#fff",
        border: "2px solid #DDDDE2",
        borderRadius: 20,
        boxShadow: "0 8px 20px rgba(14,14,16,0.16)",
        boxSizing: "border-box",
        color: ink,
        opacity,
      }}
    >
      <span
        style={{ fontFamily: mono, fontSize: 80, fontWeight: 700, fontVariantLigatures: "none" }}
      >
        {value}
        <span style={{ fontFamily: japanese, fontSize: 52, marginLeft: 12 }}>時間</span>
      </span>
    </div>
  );
}

export default function CalculatorStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = beatClock(beats, [0.8, 1.6, 1.6, 0.8]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);

  const rise = easeOut(progress(0, 0, 0.45));
  const totalNote = easeOut(progress(0, 0.5, 0.4));
  const card = easeOut(progress(1, 0, 0.4));
  const mergeNote = easeOut(progress(1, 0.3, 0.4));
  // 表示は古い数字を消してから新しい数字を出す。
  const zero = 1 - progress(1, 0.5, 0.65);
  const three = progress(1, 0.65, 0.8) * (1 - progress(2, 0.5, 0.65));
  const seven = progress(2, 0.65, 0.8);
  const cardThree = 1 - progress(2, 0, 0.2);
  const cardFour = progress(2, 0.2, 0.4);
  // キーは 1 文目で光り、2 文目の頭で一度消えて、もう一度光る。
  const keyGlow =
    progress(1, 0.3, 0.5) *
    (1 - progress(2, 0, 0.15) * (1 - progress(2, 0.15, 0.3))) *
    (1 - progress(3, 0, 0.3));
  const windowRing = progress(3, 0, 0.4);

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img src={desk} alt="" style={position({ x: 0, y: 0, width: 1920, height: 960 })} />
      <div style={{ opacity: rise, transform: `translateY(${30 * (1 - rise)}px)` }}>
        <Img src={calculator} alt="" style={position(calc)} />
        <div
          style={{
            ...position(keyRect),
            ...center,
            color: "#fff",
            fontFamily: mono,
            fontSize: 56,
            fontWeight: 700,
          }}
        >
          +
        </div>
        <Digit value={0} opacity={zero * rise} />
        <Digit value={3} opacity={three} />
        <Digit value={7} opacity={seven} />
      </div>
      <Note
        name="totalHours"
        rect={{ x: 1400, y: 125, width: 340, height: 76 }}
        color={blue}
        show={totalNote}
      />
      <Note
        name="mergeHours"
        rect={{ x: 1380, y: 547, width: 340, height: 76 }}
        color={violet}
        show={mergeNote}
      />
      <SlipCard value={3} opacity={card * cardThree} />
      <SlipCard value={4} opacity={cardFour} />
      <Ring rect={keyRect} pad={10} radius={20} opacity={keyGlow} />
      <Ring rect={windowRect} pad={30} radius={36} opacity={windowRing} />
    </div>
  );
}
