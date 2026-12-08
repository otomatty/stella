// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「受付の机に、貸出の決まりがあります。」左に青の枠の「貸出の決まり」のカードが、項目の行なしで出る。
// 1 「決まりには、日数と回数の項目があります。」日数と回数の 2 行が出る。
// 2 「ここに、延滞の罰金の項目を足します。」3 行目の罰金の行がピンクで出る。
// 3 「決まりを受け取る側の型にも、同じ項目を持たせたいと思います。」右にすみれ色の「受け取る側の型」のカード。日数・回数の行と、ピンクの破線の空欄。間に矢印。
// 4 「手で書き写した型を直し忘れないために、どう書けばよいでしょうか。」右端にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 左のカード [260,200,560,360]、行は y=290 から 70 ごと (高さ 58)。
// 1: 日数 [284,290,512,58]、回数 [284,360,512,58]。
// 2: 罰金 [284,430,512,58] がピンク。
// 3: 右のカード [1060,200,560,360]、矢印 [840,360,200,40]。
// 4: 3 に「?」 [1660,310,220,260]。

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

function Card({
  x,
  title,
  color,
  opacity,
  rows,
}: {
  x: number;
  title: string;
  color: string;
  opacity: number;
  rows: { label: string; value?: string; opacity: number; hot?: boolean; empty?: boolean }[];
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: 200,
        width: 560,
        height: 360,
        borderRadius: 28,
        background: "#fff",
        border: `6px solid ${color}`,
        boxSizing: "border-box",
        opacity,
        transform: `scale(${0.94 + 0.06 * opacity})`,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "100%",
          height: 70,
          background: color,
          borderRadius: "20px 20px 0 0",
          color: "#fff",
          fontFamily: japanese,
          fontSize: 40,
          fontWeight: 700,
          display: "grid",
          placeItems: "center",
        }}
      >
        {title}
      </div>
      {rows.map((row, i) => (
        <div
          key={row.label}
          style={{
            position: "absolute",
            left: 18,
            top: 90 + i * 70,
            width: 512,
            height: 58,
            borderRadius: 14,
            boxSizing: "border-box",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 24px",
            fontFamily: japanese,
            fontSize: 36,
            opacity: row.opacity,
            border: row.empty ? `4px dashed ${pink}` : row.hot ? `4px solid ${pink}` : "none",
            background: row.hot ? pink : "#F4F4F6",
            color: row.hot ? "#fff" : ink,
          }}
        >
          <span>{row.empty ? "" : row.label}</span>
          <span>{row.empty ? "" : row.value}</span>
        </div>
      ))}
    </div>
  );
}

export default function LoanRuleStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = beatClock(beats, [1.5, 1.5, 1.8, 2.2, 1.8]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);
  const card = easeOut(progress(0, 0.3, 0.5));
  const rowsIn = easeOut(progress(1, 0.2, 0.5));
  const fine = easeOut(progress(2, 0.3, 0.5));
  const second = easeOut(progress(3, 0.6, 0.5));
  const arrow = progress(3, 0.4, 0.4);
  const question = easeOut(progress(4, 0, 0.4));
  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img
        src={desk}
        alt=""
        style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 960 }}
      />
      <Card
        x={260}
        title="貸出の決まり"
        color={blue}
        opacity={card}
        rows={[
          { label: "日数", value: "14", opacity: rowsIn },
          { label: "回数", value: "1", opacity: rowsIn },
          { label: "罰金", value: "0", opacity: fine, hot: true },
        ]}
      />
      <Card
        x={1060}
        title="受け取る側の型"
        color={violet}
        opacity={second}
        rows={[
          { label: "日数", opacity: 1 },
          { label: "回数", opacity: 1 },
          { label: "罰金", opacity: 1, empty: true },
        ]}
      />
      <svg
        width={200}
        height={40}
        viewBox="0 0 200 40"
        style={{ position: "absolute", left: 840, top: 360, opacity: arrow }}
        fill="none"
        stroke={ink}
        strokeWidth={8}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 20 H190 M164 4 L190 20 L164 36" />
      </svg>
      <div
        style={{
          position: "absolute",
          left: 1660,
          top: 310,
          width: 220,
          height: 260,
          display: "grid",
          placeItems: "center",
          borderRadius: 40,
          background: "rgba(255,255,255,0.92)",
          color: pink,
          fontFamily: japanese,
          fontSize: 200,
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
