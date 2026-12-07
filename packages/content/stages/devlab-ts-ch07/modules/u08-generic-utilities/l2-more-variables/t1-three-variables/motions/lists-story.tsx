// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「町の図書室に、本の題名の一覧があります。」青のチップ「月の本」「星の本」が 1 行目に出る。
// 1 「もう一つ、それぞれの本の冊数の一覧があります。」2 行目に青のチップ「2」「1」が出る。
// 2 「同じ番号どうしを、一つの文にしたいと思います。」3 行目に点線の空のチップが 2 つ、同じ番号の上下を結ぶ点線の線が出る。
// 3 「題名と冊数が、一つの文になります。」点線のチップに「月の本 x2」「星の本 x1」が入る。
// 4 「入力の型が二つ、結果の型がもう一つのとき、型変数はどう書けばよいでしょうか。」ピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 題名のチップ [620,240,260,100]・[960,240,260,100]、行の名前 [200,265,360,50]。
// 1: 冊数のチップ [620,420,260,100]・[960,420,260,100]、行の名前 [200,445,360,50]。
// 2: 点線のチップ [620,640,260,100]・[960,640,260,100]、行の名前 [200,665,360,50]、線 x 750 と x 1090 (y 520〜640)。
// 3: 点線のチップが青の文字入りの実線のチップに替わる。
// 4: 「?」 [1330,600,160,180]。

import type { CSSProperties } from "react";
import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import readingRoom from "../assets/art/reading-room.png";
import { blue, ink, mute, pink, useMotionTime } from "./combine-parts";

const japanese = "Noto Sans JP";
const mono = "JetBrains Mono";

function box(left: number, top: number, width: number, height: number): CSSProperties {
  return { position: "absolute", left, top, width, height };
}
const centered = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

const columns = [620, 960] as const;
const rows = [
  { y: 240, name: "題名の一覧", items: ["月の本", "星の本"] },
  { y: 420, name: "冊数の一覧", items: ["2", "1"] },
] as const;
const sentences = ["月の本 x2", "星の本 x1"] as const;

export default function ListsStory({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [1.2, 1.4, 1.6, 1.4, 2]);
  const show = [progress(0, 0, 0.5), progress(1, 0, 0.5)];
  const ghost = progress(2, 0, 0.5);
  const filled = progress(3, 0, 0.5);
  const question = progress(4, 0, 0.4);
  const mutedColor = "#595961";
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
      {rows.map(({ y, name, items }, r) => (
        <div key={name} style={{ opacity: show[r] }}>
          <div
            style={{
              ...box(200, y + 25, 360, 50),
              display: "flex",
              alignItems: "center",
              color: mutedColor,
              fontSize: 36,
              fontWeight: 700,
            }}
          >
            {name}
          </div>
          {items.map((text, i) => (
            <div
              key={text}
              style={{
                ...box(columns[i], y, 260, 100),
                ...centered,
                boxSizing: "border-box",
                backgroundColor: "#F4F4F7",
                border: `4px solid ${blue}`,
                borderRadius: 18,
                color: blue,
                fontFamily: mono,
                fontSize: 44,
                fontWeight: 700,
              }}
            >
              {text}
            </div>
          ))}
        </div>
      ))}
      {columns.map((x) => (
        <div
          key={x}
          style={{
            ...box(x + 128, 520, 4, 120),
            backgroundColor: mute,
            opacity: ghost,
          }}
        />
      ))}
      <div
        style={{
          ...box(200, 665, 360, 50),
          display: "flex",
          alignItems: "center",
          color: mutedColor,
          fontSize: 36,
          fontWeight: 700,
          opacity: ghost,
        }}
      >
        文の一覧
      </div>
      {sentences.map((text, i) => (
        <div key={text}>
          <div
            style={{
              ...box(columns[i], 640, 260, 100),
              boxSizing: "border-box",
              border: `4px dashed ${mutedColor}`,
              borderRadius: 18,
              backgroundColor: "rgba(255,255,255,0.8)",
              opacity: ghost * (1 - filled),
            }}
          />
          <div
            style={{
              ...box(columns[i], 640, 260, 100),
              ...centered,
              boxSizing: "border-box",
              backgroundColor: "#F4F4F7",
              border: `4px solid ${blue}`,
              borderRadius: 18,
              color: blue,
              fontFamily: mono,
              fontSize: 40,
              fontWeight: 700,
              opacity: filled,
            }}
          >
            {text}
          </div>
        </div>
      ))}
      <div
        style={{
          ...box(1330, 600, 160, 180),
          ...centered,
          color: pink,
          fontSize: 170,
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
