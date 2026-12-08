// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「受付の机で本を貸し出すと、貸出票ができます。」左に青の枠の貸出票 (題だけ) が出る。
// 1 「票には、本の番号と返却日と更新の有無が書かれています。」票の 3 行 (本の番号・返却日・更新) が順に出る。
// 2 「この票と同じ形を、更新の窓口が受け取る票の形にも使いたいと思います。」右にすみれ色の枠の「更新の窓口」が出る。
//   3 行は空欄 (すみれ色の破線)。間に矢印。
// 3 「戻り値に型を書いていない関数の、票の型を取り出すには、どう書けばよいでしょうか。」右端にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 貸出票 [260,150,560,330]、題 [260,150,560,70]。
// 1: 0 の 3 行 [284,240,512,58]・[284,310,512,58]・[284,380,512,58] (70 ごと)。
// 2: 更新の窓口 [1060,150,560,330]、行 [1084,240,512,58] から 70 ごと、矢印 [840,330,200,40]。
// 3: 2 に「?」 [1660,280,220,260]。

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
const rows = [
  ["本の番号", "7"],
  ["返却日", "24日"],
  ["更新", "まだ"],
] as const;

function Card({
  x,
  title,
  color,
  opacity,
  rowOpacity,
  empty,
}: {
  x: number;
  title: string;
  color: string;
  opacity: number;
  rowOpacity: readonly number[];
  empty: boolean;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: 150,
        width: 560,
        height: 330,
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
      {rows.map(([label, value], i) => (
        <div
          key={label}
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
            border: empty ? `4px dashed ${color}` : "none",
            background: empty ? "#fff" : "#F4F4F6",
            color: ink,
            opacity: rowOpacity[i],
          }}
        >
          <span>{empty ? "" : label}</span>
          <span>{empty ? "" : value}</span>
        </div>
      ))}
    </div>
  );
}

export default function LoanSlipStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = beatClock(beats, [2.4, 3.6, 4.2, 4.8]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);
  const first = easeOut(progress(0, 0.3, 0.5));
  const firstRows = [0, 1, 2].map((i) => progress(1, 0.2 + 0.7 * i, 0.4 + 0.7 * i));
  const second = easeOut(progress(2, 0.6, 0.5));
  const secondRows = [0, 1, 2].map(() => second);
  const arrow = progress(2, 0.4, 0.4);
  const question = easeOut(progress(3, 0, 0.4));
  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img
        src={desk}
        alt=""
        style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 960 }}
      />
      <Card
        x={260}
        title="貸出票"
        color={blue}
        opacity={first}
        rowOpacity={firstRows}
        empty={false}
      />
      <Card
        x={1060}
        title="更新の窓口"
        color={violet}
        opacity={second}
        rowOpacity={secondRows}
        empty
      />
      <svg
        width={200}
        height={40}
        viewBox="0 0 200 40"
        style={{ position: "absolute", left: 840, top: 330, opacity: arrow }}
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
          top: 280,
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
