// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「受付の机に、本が 2 冊あります。」左右に青の枠の本のカード (番号・題名・著者・ページ数の 4 行) が出る。
// 1 「2 冊の本を、ページ数か番号の差で比べたいと思います。」両方のカードの番号とページ数の行がピンクになる。間にピンクの丸「差」が出る。
// 2 「引き算できる項目名だけを受け取るには、どう書けばよいでしょうか。」右端にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 左のカード [260,150,560,420]、右のカード [1060,150,560,420]、行は y=240 から 70 ごと (高さ 58)。
// 1: 番号の行 [284,240,512,58]・[1084,240,512,58]、ページ数の行 [284,450,512,58]・[1084,450,512,58] がピンク。丸 [850,290,180,180]。
// 2: 「?」 [1660,260,220,260]。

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
const moon = [
  ["番号", "1"],
  ["題名", "月の本"],
  ["著者", "山田"],
  ["ページ数", "320"],
] as const;
const hill = [
  ["番号", "2"],
  ["題名", "丘の本"],
  ["著者", "森"],
  ["ページ数", "250"],
] as const;

function Card({
  x,
  rows,
  opacity,
  hot,
}: {
  x: number;
  rows: readonly (readonly [string, string])[];
  opacity: number;
  hot: number;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: 150,
        width: 560,
        height: 420,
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
        本
      </div>
      {rows.map(([label, value], i) => {
        const isHot = label === "番号" || label === "ページ数";
        const on = isHot && hot > 0;
        return (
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
              border: on ? `4px solid ${pink}` : "none",
              background: on ? pink : "#F4F4F6",
              color: on ? "#fff" : ink,
            }}
          >
            <span>{label}</span>
            <span>{value}</span>
          </div>
        );
      })}
    </div>
  );
}

export default function GapStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = beatClock(beats, [1.6, 2.1, 1.5]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);
  const first = easeOut(progress(0, 0.3, 0.5));
  const second = easeOut(progress(0, 0.7, 0.5));
  const hot = progress(1, 0.5, 0.4);
  const badge = easeOut(progress(1, 0.9, 0.4));
  const question = easeOut(progress(2, 0, 0.4));
  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img
        src={desk}
        alt=""
        style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 960 }}
      />
      <Card x={260} rows={moon} opacity={first} hot={hot} />
      <Card x={1060} rows={hill} opacity={second} hot={hot} />
      <div
        style={{
          position: "absolute",
          left: 850,
          top: 290,
          width: 180,
          height: 180,
          borderRadius: 90,
          background: pink,
          color: "#fff",
          fontFamily: japanese,
          fontSize: 100,
          fontWeight: 700,
          display: "grid",
          placeItems: "center",
          opacity: badge,
          transform: `scale(${0.9 + 0.1 * badge})`,
        }}
      >
        差
      </div>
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
