// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「受付の机に、本の情報があります。」左に青の枠の本のカード (番号・書名・著者・ページ数の 4 行) が出る。
// 1 「ここから、書名だけを取り出して使っています。」書名の行が青で塗られる。
// 2 「その書名に、所蔵数の項目を足したいと思います。」右に 2 行のカードが出る。書名の行は青、所蔵数の行はピンクの破線の空欄。間に矢印。
// 3 「取り出した型に、別の項目を足すには、どう書けばよいでしょうか。」右端にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 左のカード [260,150,560,380]、行は y=240 から 70 ごと (高さ 58)。
// 1: 0 の書名の行 [284,310,512,58] が青で塗られる。
// 2: 右のカード [1060,215,560,250]、矢印 [840,320,200,40]。
// 3: 2 に「?」 [1660,260,220,260]。

import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";

const blue = "#2563EB";
const pink = "#E62F9A";
const ink = "#0E0E10";
const japanese = "Noto Sans JP";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const easeOut = (p: number) => 1 - (1 - p) ** 3;

type Row = { label: string; value: string };

function Card({
  x,
  top,
  height,
  opacity,
  rows,
  hot,
  gap,
}: {
  x: number;
  top: number;
  height: number;
  opacity: number;
  rows: readonly Row[];
  hot: number;
  gap: boolean;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top,
        width: 560,
        height,
        borderRadius: 28,
        background: "#fff",
        border: `6px solid ${blue}`,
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
          background: blue,
          borderRadius: "20px 20px 0 0",
          color: "#fff",
          fontFamily: japanese,
          fontSize: 40,
          fontWeight: 700,
          display: "grid",
          placeItems: "center",
        }}
      >
        {gap ? "書名と所蔵数" : "本の情報"}
      </div>
      {rows.map((row, i) => {
        const isTitle = row.label === "書名";
        const isGap = gap && row.label === "所蔵数";
        const filled = isTitle && (gap || hot > 0);
        return (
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
              border: isGap ? `4px dashed ${pink}` : "none",
              background: filled ? blue : "#F4F4F6",
              color: filled ? "#fff" : ink,
            }}
          >
            <span>{isGap ? "所蔵数" : row.label}</span>
            <span>{isGap ? "" : row.value}</span>
          </div>
        );
      })}
    </div>
  );
}

const bookRows: readonly Row[] = [
  { label: "番号", value: "3" },
  { label: "書名", value: "月の本" },
  { label: "著者", value: "森" },
  { label: "ページ数", value: "120" },
];
const stockRows: readonly Row[] = [
  { label: "書名", value: "月の本" },
  { label: "所蔵数", value: "" },
];

export default function ShelfCardStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = beatClock(beats, [1.5, 2.0, 2.1, 2.0]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);
  const first = easeOut(progress(0, 0.3, 0.5));
  const hot = progress(1, 0.2, 0.4);
  const second = easeOut(progress(2, 0.6, 0.5));
  const arrow = progress(2, 0.4, 0.4);
  const question = easeOut(progress(3, 0, 0.4));
  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img
        src={desk}
        alt=""
        style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 960 }}
      />
      <Card x={260} top={150} height={380} opacity={first} rows={bookRows} hot={hot} gap={false} />
      <Card x={1060} top={215} height={250} opacity={second} rows={stockRows} hot={1} gap />
      <svg
        width={200}
        height={40}
        viewBox="0 0 200 40"
        style={{ position: "absolute", left: 840, top: 320, opacity: arrow }}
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
          top: 260,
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
