// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「閲覧席の予約が、標準とは違う設定になっています。」机と、「いまの予約」の札 (4・つける・3時間) が出る。3時間は紫。
// 1 「標準の設定は、一番の席で、ランプはつけず、一時間です。」下に青い「標準の設定」の札 (1・つけない・1時間) が出る。
// 2 「利用時間だけを、標準の設定に戻したいと思います。」標準の 1時間 から上へ青い矢印が伸び、いまの予約の 3時間 が青い 1時間 に替わる。
// 3 「項目名を変数で受け取って書き戻すには、どう書けばよいでしょうか。」ピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 机 [180,420,440,400]、いまの札 [700,130,944,300]、枠 [728,230,280,170]・[1032,230,280,170]・[1336,230,280,170]。
// 1: 0 に標準の札 [700,520,944,300]、枠 [728,620,280,170]・[1032,620,280,170]・[1336,620,280,170]。
// 2: 1 に矢印 [1464,436,24,78]、いまの利用時間が青い「1時間」。
// 3: 2 に「?」 [1684,330,200,220]。

import type { CSSProperties } from "react";
import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import readingDesk from "../assets/art/reading-desk.png";
import readingRoom from "../assets/art/reading-room.png";
import { blue, ink, pink, useMotionTime, violet } from "./key-parts";

const japanese = "Noto Sans JP";
const grey = "#DDDDE2";
const paper = "#F4F4F7";
const mute = "#595961";
const centered = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

function box(left: number, top: number, width: number, height: number): CSSProperties {
  return { position: "absolute", left, top, width, height };
}

const xs = [728, 1032, 1336] as const;
const captions = ["席の番号", "ランプ", "利用時間"] as const;
const current = ["4", "つける", "3時間"] as const;
const standard = ["1", "つけない", "1時間"] as const;

function Card({
  top,
  title,
  titleColor,
  borderColor,
  values,
  valueColor,
  opacity,
  hoursOverride,
}: {
  top: number;
  title: string;
  titleColor: string;
  borderColor: string;
  values: readonly string[];
  valueColor: (index: number) => string;
  opacity: number;
  hoursOverride?: { value: string; color: string; opacity: number };
}) {
  return (
    <div style={{ opacity }}>
      <div
        style={{
          ...box(700, top, 944, 300),
          boxSizing: "border-box",
          backgroundColor: "#fff",
          border: `4px solid ${borderColor}`,
          borderRadius: 28,
          boxShadow: "0 8px 20px rgba(14,14,16,0.16)",
        }}
      />
      <div
        style={{
          ...box(728, top + 24, 280, 64),
          ...centered,
          backgroundColor: titleColor,
          borderRadius: 12,
          color: "#fff",
          fontSize: 38,
          fontWeight: 700,
        }}
      >
        {title}
      </div>
      {xs.map((x, index) => (
        <div key={captions[index]}>
          <div
            style={{
              ...box(x, top + 100, 280, 170),
              boxSizing: "border-box",
              backgroundColor: paper,
              border: `3px solid ${grey}`,
              borderRadius: 20,
            }}
          />
          <div
            style={{
              ...box(x, top + 114, 280, 44),
              ...centered,
              color: mute,
              fontSize: 34,
              fontWeight: 700,
            }}
          >
            {captions[index]}
          </div>
          <div
            style={{
              ...box(x, top + 180, 280, 70),
              ...centered,
              color: valueColor(index),
              fontSize: 54,
              fontWeight: 700,
              opacity: index === 2 && hoursOverride ? 1 - hoursOverride.opacity : 1,
            }}
          >
            {values[index]}
          </div>
          {index === 2 && hoursOverride ? (
            <div
              style={{
                ...box(x, top + 180, 280, 70),
                ...centered,
                color: hoursOverride.color,
                fontSize: 54,
                fontWeight: 700,
                opacity: hoursOverride.opacity,
              }}
            >
              {hoursOverride.value}
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}

export default function ResetStory({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [1.2, 1.2, 1.2, 0.8]);
  const first = progress(0, 0, 0.5);
  const second = progress(1, 0, 0.5);
  const back = progress(2, 0.2, 0.7);
  const arrow = progress(2, 0, 0.4);
  const question = progress(3, 0, 0.4);
  return (
    <div
      style={{
        ...box(0, 0, 1920, 1080),
        backgroundColor: "#fff",
        color: ink,
        fontFamily: japanese,
      }}
    >
      <Img src={readingRoom} alt="" style={box(0, 0, 1920, 960)} />
      <div style={{ opacity: first }}>
        <Img src={readingDesk} alt="" style={box(180, 420, 440, 400)} />
      </div>
      <Card
        top={130}
        title="いまの予約"
        titleColor={ink}
        borderColor={ink}
        values={current}
        valueColor={(i) => (i === 2 ? violet : ink)}
        opacity={first}
        hoursOverride={{ value: "1時間", color: blue, opacity: back }}
      />
      <Card
        top={520}
        title="標準の設定"
        titleColor={blue}
        borderColor={blue}
        values={standard}
        valueColor={() => blue}
        opacity={second}
      />
      <svg
        width={1920}
        height={960}
        viewBox="0 0 1920 960"
        style={{ position: "absolute", left: 0, top: 0, opacity: arrow }}
      >
        <path
          d={`M1476 516 V ${516 - 76 * arrow}`}
          stroke={blue}
          strokeWidth={8}
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M1462 454 L1476 438 L1490 454"
          stroke={blue}
          strokeWidth={8}
          strokeLinecap="round"
          fill="none"
          opacity={arrow > 0.9 ? 1 : 0}
        />
      </svg>
      <div
        style={{
          ...box(1684, 330, 200, 220),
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
