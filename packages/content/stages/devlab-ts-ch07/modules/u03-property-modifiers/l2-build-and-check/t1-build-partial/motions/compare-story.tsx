// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「閲覧席の予約が、二つあります。」青い札「最初の予約」とすみれ色の札「あとの予約」が出る。どちらも三つの枠 (席の番号・ランプ・利用時間)。
// 1 「二つを比べると、利用時間だけが違います。」二つの札の利用時間の枠が、ピンクの枠で囲まれる。
// 2 「違う項目だけを集めた値を、作りたいと思います。」黒の札「集めた値」が出て、すみれ色の「3時間」の枠が 1 つだけ入る。
// 3 「ただし、集める箱は、はじめは空っぽです。」「3時間」の枠が消え、札に「空っぽ」と出る。
// 4 「条件に合う項目だけを足すには、どう書けばよいでしょうか。」ピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 最初の予約 [60,250,560,260]、あとの予約 [680,250,560,260]。枠は各札の中で幅 160・高さ 150。
// 1: 0 に囲み [436,336,168,158]・[1056,336,168,158] (利用時間の枠)。
// 2: 集めた値の札 [1300,250,560,260]、3時間の枠 [1320,330,160,150]。
// 3: 札の「空っぽ」 [1300,380,560,100]。
// 4: 「?」 [1680,90,160,140]。

import type { CSSProperties } from "react";
import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import readingRoom from "../assets/art/reading-room.png";
import { blue, ink, pink, useMotionTime, violet } from "./build-parts";

const japanese = "Noto Sans JP";
const grey = "#DDDDE2";
const paper = "#F4F4F7";
const mute = "#595961";
const centered = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

function box(left: number, top: number, width: number, height: number): CSSProperties {
  return { position: "absolute", left, top, width, height };
}

const captions = ["席の番号", "ランプ", "利用時間"] as const;
const firstValues = ["1", "つけない", "1時間"] as const;
const secondValues = ["1", "つけない", "3時間"] as const;

function Plan({
  x,
  title,
  color,
  values,
  opacity,
}: {
  x: number;
  title: string;
  color: string;
  values: readonly string[];
  opacity: number;
}) {
  return (
    <div style={{ opacity }}>
      <div
        style={{
          ...box(x, 250, 560, 260),
          boxSizing: "border-box",
          backgroundColor: "#fff",
          border: `4px solid ${color}`,
          borderRadius: 28,
          boxShadow: "0 8px 20px rgba(14,14,16,0.16)",
        }}
      />
      <div
        style={{
          ...box(x + 20, 268, 220, 56),
          ...centered,
          backgroundColor: color,
          borderRadius: 12,
          color: "#fff",
          fontSize: 34,
          fontWeight: 700,
        }}
      >
        {title}
      </div>
      {captions.map((caption, index) => (
        <div key={caption}>
          <div
            style={{
              ...box(x + 20 + 180 * index, 340, 160, 150),
              boxSizing: "border-box",
              backgroundColor: paper,
              border: `3px solid ${grey}`,
              borderRadius: 18,
            }}
          />
          <div
            style={{
              ...box(x + 20 + 180 * index, 352, 160, 40),
              ...centered,
              color: mute,
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            {caption}
          </div>
          <div
            style={{
              ...box(x + 20 + 180 * index, 410, 160, 60),
              ...centered,
              color,
              fontSize: values[index].length > 3 ? 34 : 44,
              fontWeight: 700,
            }}
          >
            {values[index]}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function CompareStory({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [1.0, 0.8, 1.2, 0.8, 0.8]);
  const plans = progress(0, 0, 0.5);
  const differ = progress(1, 0, 0.4);
  const target = progress(2, 0, 0.5);
  const empty = progress(3, 0, 0.4);
  const question = progress(4, 0, 0.4);
  const slot = target * (1 - empty);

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
      <Plan x={60} title="最初の予約" color={blue} values={firstValues} opacity={plans} />
      <Plan x={680} title="あとの予約" color={violet} values={secondValues} opacity={plans} />
      {[440, 1060].map((left) => (
        <div
          key={left}
          style={{
            ...box(left - 4, 336, 168, 158),
            boxSizing: "border-box",
            border: `6px solid ${pink}`,
            borderRadius: 22,
            opacity: differ,
          }}
        />
      ))}
      <div style={{ opacity: target }}>
        <div
          style={{
            ...box(1300, 250, 560, 260),
            boxSizing: "border-box",
            backgroundColor: "#fff",
            border: `4px solid ${ink}`,
            borderRadius: 28,
            boxShadow: "0 8px 20px rgba(14,14,16,0.16)",
          }}
        />
        <div
          style={{
            ...box(1320, 268, 220, 56),
            ...centered,
            backgroundColor: ink,
            borderRadius: 12,
            color: "#fff",
            fontSize: 34,
            fontWeight: 700,
          }}
        >
          集めた値
        </div>
      </div>
      <div style={{ opacity: slot }}>
        <div
          style={{
            ...box(1320, 340, 160, 150),
            boxSizing: "border-box",
            backgroundColor: paper,
            border: `3px solid ${violet}`,
            borderRadius: 18,
          }}
        />
        <div
          style={{
            ...box(1320, 352, 160, 40),
            ...centered,
            color: mute,
            fontSize: 28,
            fontWeight: 700,
          }}
        >
          利用時間
        </div>
        <div
          style={{
            ...box(1320, 410, 160, 60),
            ...centered,
            color: violet,
            fontSize: 34,
            fontWeight: 700,
          }}
        >
          3時間
        </div>
      </div>
      <div
        style={{
          ...box(1300, 380, 560, 100),
          ...centered,
          color: mute,
          fontSize: 48,
          fontWeight: 700,
          opacity: empty,
        }}
      >
        空っぽ
      </div>
      <div
        style={{
          ...box(1680, 90, 160, 140),
          ...centered,
          backgroundColor: "rgba(255,255,255,0.92)",
          borderRadius: 40,
          color: pink,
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
