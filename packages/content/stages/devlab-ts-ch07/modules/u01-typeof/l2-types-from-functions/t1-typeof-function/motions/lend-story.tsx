// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「貸出の窓口に、本を貸し出す関数があります。」左に青の枠の札「貸出の関数」が出る。
// 1 「この関数は、本の番号と日数を受け取り、控えの文字を返します。」札に 3 行 (引数 本の番号・引数 日数・戻り値 控え) が順に出る。
// 2 「この関数と同じ形の関数を、別の場所で差し替えたいと思います。」右に紫の破線の札が出る。行の名前 (引数・引数・戻り値) だけ付き、中は空欄。間に矢印。
// 3 「引数と戻り値の型を書き写さずに、型にするには、どう書けばよいでしょうか。」右端にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 札 [200,170,660,430]、行は y=260 から 110 ごと (高さ 90)。
// 1: 0 の 3 行 [224,260,612,90]・[224,370,612,90]・[224,480,612,90]。
// 2: 右の札 [1060,170,660,430]、矢印 [880,380,160,40]。
// 3: 2 に「?」 [1740,300,160,200]。

import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";
import { blue, ink, pink, useMotionTime, violet } from "./lend-parts";

const japanese = "Noto Sans JP";
const mute = "#595961";
const rows = [
  ["引数", "本の番号"],
  ["引数", "日数"],
  ["戻り値", "控えの文字"],
] as const;
const easeOut = (p: number) => 1 - (1 - p) ** 3;

function Card({
  x,
  color,
  title,
  opacity,
  rowOpacity,
  dashed,
}: {
  x: number;
  color: string;
  title: string;
  opacity: number;
  rowOpacity: (index: number) => number;
  dashed: boolean;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: 170,
        width: 660,
        height: 430,
        borderRadius: 28,
        background: "#fff",
        border: `6px ${dashed ? "dashed" : "solid"} ${color}`,
        boxSizing: "border-box",
        opacity,
        transform: `scale(${0.94 + 0.06 * opacity})`,
        fontFamily: japanese,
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
          borderRadius: "16px 16px 0 0",
          color: "#fff",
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
          key={`${label}-${value}`}
          style={{
            position: "absolute",
            left: 18,
            top: 90 + i * 110,
            width: 612,
            height: 90,
            borderRadius: 16,
            boxSizing: "border-box",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 28px",
            fontSize: 40,
            fontWeight: 700,
            background: dashed ? "#fff" : "#F4F4F6",
            border: dashed ? `4px dashed ${color}` : "none",
            opacity: rowOpacity(i),
          }}
        >
          <span style={{ color: mute, fontSize: 34 }}>{label}</span>
          <span style={{ color: ink }}>{dashed ? "" : value}</span>
        </div>
      ))}
    </div>
  );
}

export default function LendStory({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [1.5, 2.2, 2.2, 1.5]);
  const first = easeOut(progress(0, 0.3, 0.8));
  const rowOn = (i: number) => progress(1, 0.2 + 0.6 * i, 0.6 + 0.6 * i);
  const second = easeOut(progress(2, 0.4, 1));
  const arrow = progress(2, 0.2, 0.7);
  const question = easeOut(progress(3, 0, 0.5));
  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img
        src={desk}
        alt=""
        style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 960 }}
      />
      <Card
        x={200}
        color={blue}
        title="貸出の関数"
        opacity={first}
        rowOpacity={rowOn}
        dashed={false}
      />
      <Card
        x={1060}
        color={violet}
        title="差し替える関数"
        opacity={second}
        rowOpacity={() => 1}
        dashed
      />
      <svg
        width={160}
        height={40}
        viewBox="0 0 160 40"
        style={{ position: "absolute", left: 880, top: 380, opacity: arrow }}
        fill="none"
        stroke={ink}
        strokeWidth={8}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 20 H150 M124 4 L150 20 L124 36" />
      </svg>
      <div
        style={{
          position: "absolute",
          left: 1740,
          top: 300,
          width: 160,
          height: 200,
          display: "grid",
          placeItems: "center",
          borderRadius: 40,
          background: "rgba(255,255,255,0.92)",
          color: pink,
          fontFamily: japanese,
          fontSize: 150,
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
