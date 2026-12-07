// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「図書室の配架予定には、棚ごとに本の題名が並んでいます。」左に青い札「元の予定」が出て、絵本・小説・案内書の三つの棚に題名が並ぶ。
// 1 「小説の棚に「月の本」を足した予定を、作りたいと思います。」右に紫の破線の札「足した予定」が出る。小説の棚に「雨の本」と紫の「月の本」。
// 2 「元の予定は、書き換えずに残したいと思います。」左の札がピンクで囲まれ、「そのまま」の札が付く。
// 3 「小説の棚だけを替えた予定は、どう書けばよいでしょうか。」右の札の上にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 左の札 [140,230,760,560]、棚の行 [170,330,700,110]・[170,470,700,110]・[170,610,700,110]。
// 1: 右の札 [1020,230,760,560]、小説の行 [1050,470,700,110]。
// 2: 囲み [132,222,776,576]、「そのまま」[640,236,220,56]。
// 3: 「?」 [1660,130,150,150]。

import type { CSSProperties } from "react";
import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import readingRoom from "../assets/art/reading-room.png";
import { blue, ink, pink, useMotionTime, violet } from "./shelf-parts";

const japanese = "Noto Sans JP";
const grey = "#DDDDE2";
const paper = "#F4F4F7";
const mute = "#595961";
const centered = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

function box(left: number, top: number, width: number, height: number): CSSProperties {
  return { position: "absolute", left, top, width, height };
}

const rows = [
  { label: "絵本", titles: ["うみ"], y: 330 },
  { label: "小説", titles: ["雨の本"], y: 470 },
  { label: "案内書", titles: ["地図"], y: 610 },
] as const;

function Chip({
  text,
  color,
  left,
  top,
}: {
  text: string;
  color: string;
  left: number;
  top: number;
}) {
  const width = text.length * 38 + 40;
  return (
    <div
      style={{
        ...box(left, top, width, 64),
        ...centered,
        backgroundColor: color,
        borderRadius: 14,
        color: "#fff",
        fontSize: 38,
        fontWeight: 700,
      }}
    >
      {text}
    </div>
  );
}

function PlanSheet({
  left,
  title,
  color,
  dashed,
  extra,
}: {
  left: number;
  title: string;
  color: string;
  dashed?: boolean;
  extra?: boolean;
}) {
  return (
    <div>
      <div
        style={{
          ...box(left, 230, 760, 560),
          boxSizing: "border-box",
          backgroundColor: "#fff",
          border: `5px ${dashed ? "dashed" : "solid"} ${color}`,
          borderRadius: 28,
          boxShadow: "0 8px 20px rgba(14,14,16,0.16)",
        }}
      />
      <div
        style={{
          ...box(left + 30, 250, 400, 56),
          display: "flex",
          alignItems: "center",
          color,
          fontFamily: japanese,
          fontSize: 38,
          fontWeight: 700,
        }}
      >
        {title}
      </div>
      {rows.map((row) => (
        <div key={row.label}>
          <div
            style={{
              ...box(left + 30, row.y, 700, 110),
              boxSizing: "border-box",
              backgroundColor: paper,
              border: `3px solid ${grey}`,
              borderRadius: 20,
            }}
          />
          <div
            style={{
              ...box(left + 50, row.y + 20, 150, 70),
              display: "flex",
              alignItems: "center",
              color: mute,
              fontSize: 36,
              fontWeight: 700,
            }}
          >
            {row.label}
          </div>
          {row.titles.map((text, index) => (
            <Chip
              key={text}
              text={text}
              color={blue}
              left={left + 220 + index * 160}
              top={row.y + 23}
            />
          ))}
          {extra && row.label === "小説" ? (
            <Chip text="月の本" color={violet} left={left + 220 + 190} top={row.y + 23} />
          ) : null}
        </div>
      ))}
    </div>
  );
}

export default function ShelfPlanStory({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [1, 1, 0.9, 0.9]);
  const current = progress(0, 0, 0.5);
  const wanted = progress(1, 0, 0.5);
  const keep = progress(2, 0, 0.4);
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
      <div style={{ opacity: current }}>
        <PlanSheet left={140} title="元の予定" color={blue} />
      </div>
      <div style={{ opacity: wanted }}>
        <PlanSheet left={1020} title="足した予定" color={violet} dashed extra />
      </div>
      <div
        style={{
          ...box(132, 222, 776, 576),
          boxSizing: "border-box",
          border: `6px solid ${pink}`,
          borderRadius: 34,
          opacity: keep,
        }}
      />
      <div
        style={{
          ...box(640, 236, 220, 56),
          ...centered,
          backgroundColor: pink,
          borderRadius: 12,
          color: "#fff",
          fontSize: 34,
          fontWeight: 700,
          opacity: keep,
        }}
      >
        そのまま
      </div>
      <div
        style={{
          ...box(1660, 130, 150, 150),
          ...centered,
          backgroundColor: "rgba(255,255,255,0.92)",
          borderRadius: 40,
          color: pink,
          fontSize: 130,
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
