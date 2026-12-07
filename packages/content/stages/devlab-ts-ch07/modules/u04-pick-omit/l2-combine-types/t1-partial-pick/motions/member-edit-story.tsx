// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「受付の机に、会員の情報があります。」左に青の枠の会員カード (番号・氏名・メール・暗証番号・電話・入会日の 6 行) が出る。
// 1 「更新できるのは、氏名とメールだけです。」氏名とメールの行にすみれ色の枠が付く。右に青の枠の更新の用紙が出て、
//   氏名とメールの行が空欄で並ぶ。間に矢印。
// 2 「変えたいほうだけを書いて、更新したいと思います。」用紙のメールの欄に青い字 b@town.jp が入る。氏名の欄は破線の空欄のまま。
// 3 「取り出した項目を、さらに省略できるようにするには、どう書けばよいでしょうか。」右端にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: カード [260,150,560,560]、行は y=240 から 70 ごと (高さ 58)。
// 1: 氏名の行 [284,310,512,58]・メールの行 [284,380,512,58] がすみれ色の枠。用紙 [1060,150,560,280]、矢印 [840,330,200,40]。
// 2: メールの欄 [1100,310,480,58] に b@town.jp。氏名の欄 [1100,240,480,58] は破線。
// 3: 「?」 [1660,230,220,260]。

import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";

const blue = "#2563EB";
const violet = "#8330C7";
const pink = "#E62F9A";
const ink = "#0E0E10";
const mute = "#6B6B75";
const japanese = "Noto Sans JP";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const easeOut = (p: number) => 1 - (1 - p) ** 3;
const rows = [
  ["番号", "7"],
  ["氏名", "山田"],
  ["メール", "a@town.jp"],
  ["暗証番号", "4821"],
  ["電話", "0120"],
  ["入会日", "4月"],
] as const;

function Header({ title }: { title: string }) {
  return (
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
      {title}
    </div>
  );
}

function Frame({
  x,
  height,
  opacity,
  children,
}: {
  x: number;
  height: number;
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
        border: `6px solid ${blue}`,
        boxSizing: "border-box",
        opacity,
        transform: `scale(${0.94 + 0.06 * opacity})`,
      }}
    >
      {children}
    </div>
  );
}

const rowBase = {
  position: "absolute",
  left: 18,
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
} as const;

export default function MemberEditStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = beatClock(beats, [1.5, 1.8, 2.1, 2.6]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);
  const first = easeOut(progress(0, 0.3, 0.5));
  const pick = progress(1, 0.2, 0.4);
  const paper = easeOut(progress(1, 0.6, 0.5));
  const arrow = progress(1, 0.4, 0.4);
  const fill = progress(2, 0.5, 0.5);
  const question = easeOut(progress(3, 1.4, 0.4));
  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img
        src={desk}
        alt=""
        style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 960 }}
      />
      <Frame x={260} height={560} opacity={first}>
        <Header title="会員の情報" />
        {rows.map(([label, value], i) => {
          const marked = i === 1 || i === 2;
          return (
            <div
              key={label}
              style={{
                ...rowBase,
                top: 90 + i * 70,
                background: "#F4F4F6",
                border: marked && pick > 0 ? `4px solid ${violet}` : "none",
              }}
            >
              <span>{label}</span>
              <span>{value}</span>
            </div>
          );
        })}
      </Frame>
      <Frame x={1060} height={280} opacity={paper}>
        <Header title="更新の用紙" />
        <div style={{ ...rowBase, top: 90, background: "#F4F4F6", border: `4px solid ${violet}` }}>
          <span>氏名</span>
          <span
            style={{
              width: 300,
              height: 40,
              borderRadius: 10,
              border: `3px dashed ${mute}`,
              background: "#fff",
              boxSizing: "border-box",
            }}
          />
        </div>
        <div style={{ ...rowBase, top: 160, background: "#F4F4F6", border: `4px solid ${violet}` }}>
          <span>メール</span>
          <span
            style={{
              width: 300,
              height: 40,
              borderRadius: 10,
              border: `3px solid ${fill > 0 ? blue : mute}`,
              background: "#fff",
              boxSizing: "border-box",
              color: blue,
              fontSize: 28,
              display: "grid",
              placeItems: "center",
              fontFamily: "'JetBrains Mono', 'Noto Sans JP'",
            }}
          >
            <span style={{ opacity: fill }}>b@town.jp</span>
          </span>
        </div>
      </Frame>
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
