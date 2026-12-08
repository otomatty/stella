// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「受付の机に、本の札があります。」左に青の枠の本の札 (番号・書名・著者・ページ数の 4 行) が出る。
// 1 「貸出の一覧には、書名と著者だけを出します。」書名と著者の行が紫になる。
// 2 「その順に、札から値を取り出して並べたいと思います。」右に 2 行の一覧の札が出る (月の本・山田)。間に矢印。
// 3 「項目名の並びを使って、値の並びを作るには、どう書けばよいでしょうか。」右端にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 札 [260,150,560,400]、行は y=240 から 70 ごと (高さ 58)。
// 1: 0 の書名の行 [278,310,512,58]・著者の行 [278,380,512,58] が紫。
// 2: 右の札 [1060,150,560,250]、行 [1078,240,512,58]・[1078,310,512,58]、矢印 [840,300,200,40]。
// 3: 2 に「?」 [1660,230,220,260]。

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
  ["番号", "7"],
  ["書名", "月の本"],
  ["著者", "山田"],
  ["ページ数", "320"],
] as const;
const listRows = ["月の本", "山田"] as const;

function Row({
  top,
  left,
  label,
  value,
  hot,
}: {
  top: number;
  left: number;
  label?: string;
  value: string;
  hot: number;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width: 512,
        height: 58,
        borderRadius: 14,
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        justifyContent: label ? "space-between" : "center",
        padding: "0 24px",
        fontFamily: japanese,
        fontSize: 36,
        background: hot > 0 ? violet : "#F4F4F6",
        color: hot > 0 ? "#fff" : ink,
      }}
    >
      {label ? <span>{label}</span> : null}
      <span>{value}</span>
    </div>
  );
}

function Card({
  x,
  height,
  color,
  title,
  opacity,
  children,
}: {
  x: number;
  height: number;
  color: string;
  title: string;
  opacity: number;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: 150,
        width: 560,
        height,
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
      {children}
    </div>
  );
}

export default function BookCardStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = beatClock(beats, [1.5, 1.5, 2.1, 1.5]);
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
      <Card x={260} height={400} color={blue} title="本の札" opacity={first}>
        {rows.map(([label, value], i) => (
          <Row
            key={label}
            left={12}
            top={90 + i * 70}
            label={label}
            value={value}
            hot={i === 1 || i === 2 ? hot : 0}
          />
        ))}
      </Card>
      <Card x={1060} height={250} color={ink} title="貸出の一覧" opacity={second}>
        {listRows.map((value, i) => (
          <Row key={value} left={12} top={90 + i * 70} value={value} hot={1} />
        ))}
      </Card>
      <svg
        width={200}
        height={40}
        viewBox="0 0 200 40"
        style={{ position: "absolute", left: 840, top: 300, opacity: arrow }}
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
          top: 230,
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
