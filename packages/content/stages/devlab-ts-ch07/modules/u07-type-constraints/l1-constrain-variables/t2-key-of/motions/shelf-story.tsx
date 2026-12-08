// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「図書室の本には、番号、題名、著者、ページ数の項目があります。」受付の机の背景に、青の枠の本の札 (番号 7・題名 月の庭・著者 森・ページ数 240) が出る。
// 1 「受付では、項目の名前を書いた紙を渡されます。」紫の枠の紙「ページ数」が、机の右に出る。
// 2 「ページ数なら、240 を数値として受け取りたいと思います。」本の札のページ数の行がピンクの枠で囲まれ、答えの札「240」と「数値」が出る。
// 3 「ISBN の紙は、この本の項目にはありません。」紙が 4 枚 (番号・題名・著者・ページ数) に増え、答えの札が消える。灰色の破線の紙「ISBN」がピンクの✕と一緒に出る。
// 4 「本が持つ項目名に限り、値の型も項目に合わせるには、どう書けばよいでしょうか。」ピンクの「?」が、答えの札の位置に出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 本の札 [260,170,560,450]、行 [284,262,512,76]・[284,350,512,76]・[284,438,512,76]・[284,526,512,76]。
// 1: 紙 [960,230,420,150]。
// 2: 囲み [278,520,524,88]、答えの札 [960,430,420,150]。
// 3: 紙 [900,200,230,110]・[1150,200,230,110]・[900,330,230,110]・[1150,330,230,110]、ISBN の紙 [1410,265,230,110]。
// 4: 「?」 [1030,420,240,240]。

import type { CSSProperties } from "react";
import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";
import { blue, ink, pink, useMotionTime, violet } from "./key-parts";

const japanese = "Noto Sans JP";
const mute = "#595961";
const centered = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

function box(left: number, top: number, width: number, height: number): CSSProperties {
  return { position: "absolute", left, top, width, height };
}

const rows = [
  ["番号", "7"],
  ["題名", "月の庭"],
  ["著者", "森"],
  ["ページ数", "240"],
] as const;

function Slip({
  left,
  top,
  width,
  height,
  label,
  size,
  opacity,
}: {
  left: number;
  top: number;
  width: number;
  height: number;
  label: string;
  size: number;
  opacity: number;
}) {
  return (
    <div
      style={{
        ...box(left, top + 20 * (1 - opacity), width, height),
        boxSizing: "border-box",
        backgroundColor: "#fff",
        border: `5px solid ${violet}`,
        borderRadius: 22,
        boxShadow: "0 8px 20px rgba(14,14,16,0.16)",
        opacity,
      }}
    >
      <div
        style={{
          ...box(0, 10, width - 10, 32),
          ...centered,
          color: mute,
          fontSize: 24,
          fontWeight: 700,
        }}
      >
        項目の名前
      </div>
      <div
        style={{
          ...box(0, 46, width - 10, height - 62),
          ...centered,
          color: violet,
          fontSize: size,
          fontWeight: 700,
        }}
      >
        {label}
      </div>
    </div>
  );
}

export default function ShelfStory({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [1.2, 0.8, 1.0, 1.0, 1.2]);
  const card = progress(0, 0, 0.5);
  const one = progress(1, 0, 0.4);
  const ring = progress(2, 0, 0.3) * (1 - progress(3, 0, 0.3));
  const answer = progress(2, 0.3, 0.7) * (1 - progress(3, 0, 0.3));
  const four = progress(3, 0, 0.4);
  const question = progress(4, 0, 0.4);
  const grid = [
    [900, 200, "番号"],
    [1150, 200, "題名"],
    [900, 330, "著者"],
    [1150, 330, "ページ数"],
  ] as const;
  return (
    <div
      style={{
        ...box(0, 0, 1920, 1080),
        backgroundColor: "#fff",
        color: ink,
        fontFamily: japanese,
      }}
    >
      <Img src={desk} alt="" style={box(0, 0, 1920, 960)} />
      <div style={{ opacity: card }}>
        <div
          style={{
            ...box(260, 170, 560, 450),
            boxSizing: "border-box",
            backgroundColor: "#fff",
            border: `5px solid ${blue}`,
            borderRadius: 24,
            boxShadow: "0 8px 20px rgba(14,14,16,0.16)",
          }}
        />
        <div
          style={{
            ...box(260, 182, 560, 60),
            ...centered,
            color: blue,
            fontSize: 44,
            fontWeight: 700,
          }}
        >
          本
        </div>
        {rows.map(([label, value], index) => (
          <div
            key={label}
            style={{
              ...box(284, 262 + 88 * index, 512, 76),
              boxSizing: "border-box",
              backgroundColor: "#F4F4F7",
              border: "2px solid #DDDDE2",
              borderRadius: 16,
            }}
          >
            <div
              style={{
                ...box(20, 0, 200, 72),
                display: "flex",
                alignItems: "center",
                color: mute,
                fontSize: 32,
                fontWeight: 700,
              }}
            >
              {label}
            </div>
            <div
              style={{
                ...box(230, 0, 260, 72),
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                color: blue,
                fontSize: 44,
                fontWeight: 700,
              }}
            >
              {value}
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          ...box(278, 520, 524, 88),
          boxSizing: "border-box",
          border: `5px solid ${pink}`,
          borderRadius: 20,
          opacity: ring,
        }}
      />
      <Slip
        left={960}
        top={230}
        width={420}
        height={150}
        label="ページ数"
        size={64}
        opacity={one * (1 - four)}
      />
      {grid.map(([left, top, label]) => (
        <Slip
          key={label}
          left={left}
          top={top}
          width={230}
          height={110}
          label={label}
          size={40}
          opacity={four}
        />
      ))}
      <div
        style={{
          ...box(1410, 265, 230, 110),
          boxSizing: "border-box",
          backgroundColor: "#F4F4F7",
          border: "4px dashed #B8B8C2",
          borderRadius: 22,
          opacity: four,
        }}
      >
        <div
          style={{
            ...box(0, 10, 222, 32),
            ...centered,
            color: mute,
            fontSize: 24,
            fontWeight: 700,
          }}
        >
          項目の名前
        </div>
        <div
          style={{
            ...box(0, 46, 222, 48),
            ...centered,
            color: mute,
            fontSize: 40,
            fontWeight: 700,
          }}
        >
          ISBN
        </div>
        <div
          style={{
            ...box(176, -40, 90, 90),
            ...centered,
            color: pink,
            fontSize: 80,
            fontWeight: 700,
          }}
        >
          ✕
        </div>
      </div>
      <div
        style={{
          ...box(960, 430, 420, 150),
          boxSizing: "border-box",
          backgroundColor: "#fff",
          border: `5px solid ${pink}`,
          borderRadius: 22,
          boxShadow: "0 8px 20px rgba(14,14,16,0.16)",
          opacity: answer,
        }}
      >
        <div
          style={{
            ...box(0, 10, 410, 32),
            ...centered,
            color: mute,
            fontSize: 24,
            fontWeight: 700,
          }}
        >
          数値の答え
        </div>
        <div
          style={{
            ...box(0, 46, 410, 88),
            ...centered,
            color: blue,
            fontSize: 72,
            fontWeight: 700,
          }}
        >
          240
        </div>
      </div>
      <div
        style={{
          ...box(1030, 420, 240, 240),
          ...centered,
          color: pink,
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
