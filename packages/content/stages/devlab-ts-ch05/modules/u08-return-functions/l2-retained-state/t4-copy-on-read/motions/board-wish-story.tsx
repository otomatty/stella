// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「受付の板に、今日整理した棚の札が掛かっています。」札「C3」が降りてから、青の付箋 todayShelfCodes が左上に貼られる。
// 1 「印刷用の一覧には、控えの札も足します。」板の右の外側に、看板「印刷用」が出て、その下に札「控え」が降りる (板には掛けない)。
// 2 「それでも、今日の記録は C3 だけのまま残したいと思います。」板の札「C3」をピンクの枠で囲み、
//   2 つ目のフックの位置にピンクの破線の枠 (空のまま) が出る。
// 3 「一覧を渡す関数は、どう書けばよいでしょうか。」右端にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (付箋は回転前)
// 0: 板 [660,210,600,430]、札「C3」 [722,357,110,170]、青の付箋 [614,168,368,68]。
// 1: 0 に看板「印刷用」 [1320,210,300,100]、札「控え」 [1415,357,110,170]。
// 2: 1 に札「C3」の枠 [714,349,126,186]、2 つ目のフックの破線の枠 [840,353,118,178]。
// 3: 2 に「?」 [1630,350,240,260]。

import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";
import seatTag from "../assets/art/seat-tag.png";
import tagBoard from "../assets/art/tag-board.png";

type Rect = { x: number; y: number; width: number; height: number };

const blue = "#2563EB";
const pink = "#E62F9A";
const ink = "#0E0E10";
const mono = "JetBrains Mono";
const japanese = "Noto Sans JP";
const board = { x: 660, y: 210 };
const tagImage = { width: 110, height: 170 };
const hookX = [117, 239];
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const easeOut = (progress: number) => 1 - (1 - progress) ** 3;

function position({ x, y, width, height }: Rect) {
  return { position: "absolute", left: x, top: y, width, height } as const;
}

const center = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

function tagRect(hook: 0 | 1): Rect {
  // 札の穴 (55,29) をフックの中心 (hookX,176) に合わせる。
  return { x: board.x + hookX[hook] - 55, y: board.y + 176 - 29, ...tagImage };
}

function Tag({
  rect,
  label,
  drop,
  distance,
}: {
  rect: Rect;
  label: "C3" | "控え";
  drop: number;
  distance: number;
}) {
  const y = rect.y - distance * (1 - easeOut(drop));
  return (
    <div style={{ opacity: Math.min(1, drop * 4) }}>
      <Img src={seatTag} alt="" style={position({ ...rect, y })} />
      <div
        style={{
          ...position({ x: rect.x + 11, y: y + 53, width: 88, height: 100 }),
          ...center,
          color: ink,
          fontFamily: label === "C3" ? mono : japanese,
          fontSize: label === "C3" ? 48 : 42,
          fontWeight: label === "C3" ? 400 : 700,
          fontVariantLigatures: "none",
        }}
      >
        {label}
      </div>
    </div>
  );
}

function Frame({
  rect,
  opacity,
  dashed,
  padding,
}: {
  rect: Rect;
  opacity: number;
  dashed: boolean;
  padding: number;
}) {
  return (
    <div
      style={{
        ...position({
          x: rect.x - padding,
          y: rect.y - padding,
          width: rect.width + 2 * padding,
          height: rect.height + 2 * padding,
        }),
        border: `4px ${dashed ? "dashed" : "solid"} ${pink}`,
        borderRadius: 14,
        boxSizing: "border-box",
        opacity,
      }}
    />
  );
}

export default function BoardWishStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // 短い音声でも動きが終わるように、文内の時刻をまとめて縮める。
  const time = beatClock(beats, [1.5, 1.5, 2.1, 1.5]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);

  const blueDrop = progress(0, 0.8, 0.4);
  const sign = easeOut(progress(1, 0, 0.4));
  const frames = progress(2, 0.4, 0.4);
  const question = easeOut(progress(3, 0, 0.4));
  const first = tagRect(0);
  const second = tagRect(1);

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img src={desk} alt="" style={position({ x: 0, y: 0, width: 1920, height: 960 })} />
      <Img
        src={tagBoard}
        alt=""
        style={position({ x: board.x, y: board.y, width: 600, height: 430 })}
      />
      <div
        style={{
          ...position({ x: board.x + 90, y: board.y + 50, width: 420, height: 70 }),
          ...center,
          color: ink,
          fontFamily: japanese,
          fontSize: 48,
          fontWeight: 700,
        }}
      >
        今日の棚
      </div>
      <Tag rect={first} label="C3" drop={progress(0, 0, 0.4)} distance={78} />
      <Tag
        rect={{ x: 1415, y: 357, ...tagImage }}
        label="控え"
        drop={progress(1, 0.5, 0.4)}
        distance={54}
      />
      <Frame rect={first} opacity={frames} dashed={false} padding={8} />
      <Frame rect={second} opacity={frames} dashed padding={4} />
      <div
        style={{
          ...position({
            x: board.x - 46,
            y: board.y - 42 - 102 * (1 - easeOut(blueDrop)),
            width: 368,
            height: 68,
          }),
          ...center,
          borderRadius: 6,
          background: blue,
          color: "#fff",
          fontFamily: mono,
          fontSize: 36,
          fontVariantLigatures: "none",
          opacity: Math.min(1, blueDrop * 4),
          transform: "rotate(-3deg)",
        }}
      >
        todayShelfCodes
      </div>
      <div
        style={{
          ...position({ x: 1320, y: 210, width: 300, height: 100 }),
          ...center,
          borderRadius: 16,
          background: ink,
          color: "#fff",
          fontFamily: japanese,
          fontSize: 56,
          fontWeight: 700,
          opacity: sign,
          transform: `scale(${0.9 + 0.1 * sign})`,
        }}
      >
        印刷用
      </div>
      <div
        style={{
          ...position({ x: 1630, y: 350, width: 240, height: 260 }),
          ...center,
          borderRadius: 40,
          background: "rgba(255,255,255,0.92)",
          color: pink,
          fontFamily: japanese,
          fontSize: 220,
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
