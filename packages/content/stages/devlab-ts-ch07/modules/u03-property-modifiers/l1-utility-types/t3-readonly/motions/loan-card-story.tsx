// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「町の図書室には、貸出カードがあります。」青の枠の貸出カード (見出し「貸出カード」) が受付の前に出る。
// 1 「カードには、借りた本と貸出の期間が書いてあります。」カードに「本 森の本」「期間 14日」の 2 行が出る。
// 2 「期間を延ばした新しいカードを返し、元のカードは残したいと思います。」
//   間に矢印。右に新しいカードが出て、期間が 14日 のまま残る左のカードと、ピンクの「21日」の右のカードが並ぶ。
// 3 「受け取った値を書き換えないことを、型で守るには、どう書けばよいでしょうか。」ピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 左のカード [200,200,600,262]、見出し [200,200,600,64]。
// 1: 0 に行 [224,290,552,64]・[224,372,552,64]。
// 2: 矢印 [830,340,180,40]、右のカード [1040,200,600,262]、行 [1064,290,552,64]・[1064,372,552,64]。
// 3: 2 に「?」 [1680,300,200,240]。

import type { CSSProperties } from "react";
import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";
import { blue, ink, pink, useMotionTime } from "./readonly-parts";

const japanese = "Noto Sans JP";
const centered = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

function box(left: number, top: number, width: number, height: number): CSSProperties {
  return { position: "absolute", left, top, width, height };
}

function Card({
  x,
  frame,
  rows,
  opacity,
  rowOpacity,
}: {
  x: number;
  frame: number;
  rows: readonly (readonly [string, string, boolean])[];
  opacity: number;
  rowOpacity: number;
}) {
  return (
    <div
      style={{
        ...box(x, 200, 600, 262),
        boxSizing: "border-box",
        backgroundColor: "#fff",
        border: `6px solid ${blue}`,
        borderRadius: 28,
        opacity,
        transform: `scale(${0.94 + 0.06 * frame})`,
      }}
    >
      <div
        style={{
          ...box(-6, -6, 600, 64),
          ...centered,
          backgroundColor: blue,
          borderRadius: "24px 24px 0 0",
          color: "#fff",
          fontSize: 38,
          fontWeight: 700,
        }}
      >
        貸出カード
      </div>
      {rows.map(([label, value, hot], index) => (
        <div
          key={label}
          style={{
            ...box(18, 84 + index * 82, 552, 64),
            boxSizing: "border-box",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 24px",
            borderRadius: 14,
            backgroundColor: hot ? pink : "#F4F4F6",
            color: hot ? "#fff" : ink,
            fontSize: 38,
            fontWeight: 700,
            opacity: rowOpacity,
          }}
        >
          <span>{label}</span>
          <span>{value}</span>
        </div>
      ))}
    </div>
  );
}

export default function LoanCardStory({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [1.2, 1.4, 2.2, 1.2]);
  const first = progress(0, 0.2, 0.7);
  const rows = progress(1, 0.2, 0.7);
  const second = progress(2, 0.5, 1.0);
  const arrow = progress(2, 0.2, 0.6);
  const question = progress(3, 0, 0.4);
  return (
    <div style={{ ...box(0, 0, 1920, 1080), backgroundColor: "#fff", fontFamily: japanese }}>
      <Img src={desk} alt="" style={box(0, 0, 1920, 960)} />
      <Card
        x={200}
        frame={first}
        opacity={first}
        rowOpacity={rows}
        rows={[
          ["本", "森の本", false],
          ["期間", "14日", false],
        ]}
      />
      <svg
        width={180}
        height={40}
        viewBox="0 0 180 40"
        style={{ ...box(830, 340, 180, 40), opacity: arrow }}
        fill="none"
        stroke={ink}
        strokeWidth={8}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <title>新しいカードへ</title>
        <path d="M6 20 H170 M144 4 L170 20 L144 36" />
      </svg>
      <Card
        x={1040}
        frame={second}
        opacity={second}
        rowOpacity={second}
        rows={[
          ["本", "森の本", false],
          ["期間", "21日", true],
        ]}
      />
      <div
        style={{
          ...box(1680, 300, 200, 240),
          ...centered,
          backgroundColor: "rgba(255,255,255,0.92)",
          borderRadius: 40,
          color: pink,
          fontSize: 190,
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
