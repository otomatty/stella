// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「受付の机に、番号の無い入会申込があります。」左に青の枠の入会申込 (番号・氏名・暗証番号・電話・入会日の 5 行) が出る。番号の行はピンクの破線の空欄。
// 1 「番号の欄は、空いています。」番号の空欄がピンクの実線の枠になる。
// 2 「受付番号の 7 を足して、会員にしたいと思います。」右に 5 行の会員カードが出る。番号の行はピンクで「7」。間に矢印。
// 3 「除いた項目を足して、元の型に戻すには、どう書けばよいでしょうか。」右端にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 申込 [260,150,560,490]、行は y=240 から 70 ごと (高さ 58)。
// 1: 0 の番号の行 [284,240,512,58] がピンクの実線の枠。
// 2: 右のカード [1060,150,560,490]、矢印 [840,380,200,40]。
// 3: 2 に「?」 [1660,330,220,260]。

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
const rows = [
  ["番号", "7"],
  ["氏名", "山田"],
  ["暗証番号", "4821"],
  ["電話", "0120"],
  ["入会日", "4月"],
] as const;

/** `numbered` が偽なら番号の行は値が空欄 (`solid` が 0 → 1 で破線から実線の枠へ)。真ならピンクで埋める。 */
function Card({
  x,
  opacity,
  title,
  numbered,
  solid = 0,
}: {
  x: number;
  opacity: number;
  title: string;
  numbered: boolean;
  solid?: number;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: 150,
        width: 560,
        height: 490,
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
        {title}
      </div>
      {rows.map(([label, value], i) => {
        const empty = i === 0 && !numbered;
        const filled = i === 0 && numbered;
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
              border: empty ? `4px ${solid > 0.5 ? "solid" : "dashed"} ${pink}` : "none",
              background: filled ? pink : "#F4F4F6",
              color: filled ? "#fff" : ink,
            }}
          >
            <span>{label}</span>
            <span>{empty ? "" : value}</span>
          </div>
        );
      })}
    </div>
  );
}

export default function DraftStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = beatClock(beats, [1.5, 1.2, 2.1, 1.5]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);
  const first = easeOut(progress(0, 0.3, 0.5));
  const solid = progress(1, 0.2, 0.4);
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
      <Card x={260} opacity={first} title="入会申込" numbered={false} solid={solid} />
      <Card x={1060} opacity={second} title="会員" numbered />
      <svg
        width={200}
        height={40}
        viewBox="0 0 200 40"
        style={{ position: "absolute", left: 840, top: 380, opacity: arrow }}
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
          top: 330,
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
