// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「点検の記録に、12 番の席の札が掛かっています。」札「12」が降りてから、青の付箋 desks が左上に貼られる。
// 1 「案内の画面に、この一覧を渡したいと思います。」板の右に、板の形の破線の枠が出る。枠の上に看板「案内の画面」。
// 2 「画面の側で番号を足しても、点検の記録は変えたくありません。」右の破線の枠の中に札「13」が薄く出て、
//   左の板の札「12」をピンクの枠で囲む。
// 3 「一覧を返すメソッドは、どう書けばよいでしょうか。」右端にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (付箋は回転前)
// 0: 板 [300,210,600,430]、札「12」 [362,357,110,170]、青の付箋 [254,168,368,68]。
// 1: 0 に破線の枠 [960,210,600,430]、看板「案内の画面」 [1080,225,360,90]。
// 2: 1 に札「13」(薄い) [1022,357,110,170]、札「12」の枠 [354,349,126,186]。
// 3: 2 に「?」 [1680,330,220,250]。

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
const board = { x: 300, y: 210 };
const ghostBoard = { x: 960, y: 210 };
const tagImage = { width: 110, height: 170 };
const hookX = 117;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const easeOut = (progress: number) => 1 - (1 - progress) ** 3;

function position({ x, y, width, height }: Rect) {
  return { position: "absolute", left: x, top: y, width, height } as const;
}

const center = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

function tagRect(origin: { x: number; y: number }): Rect {
  // 札の穴 (55,29) をフックの中心 (hookX,176) に合わせる。
  return { x: origin.x + hookX - 55, y: origin.y + 176 - 29, ...tagImage };
}

function Tag({
  rect,
  label,
  drop,
  distance,
  opacity = 1,
}: {
  rect: Rect;
  label: string;
  drop: number;
  distance: number;
  opacity?: number;
}) {
  const y = rect.y - distance * (1 - easeOut(drop));
  return (
    <div style={{ opacity: Math.min(1, drop * 4) * opacity }}>
      <Img src={seatTag} alt="" style={position({ ...rect, y })} />
      <div
        style={{
          ...position({ x: rect.x + 11, y: y + 53, width: 88, height: 100 }),
          ...center,
          color: ink,
          fontFamily: mono,
          fontSize: 48,
          fontVariantLigatures: "none",
        }}
      >
        {label}
      </div>
    </div>
  );
}

export default function DesksWishStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // 短い音声でも動きが終わるように、文内の時刻をまとめて縮める。
  const time = beatClock(beats, [1.5, 1.5, 2.1, 1.5]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);

  const blueDrop = progress(0, 0.8, 0.4);
  const ghost = easeOut(progress(1, 0, 0.4));
  const faint = progress(2, 0, 0.4);
  const frames = progress(2, 0.4, 0.4);
  const question = easeOut(progress(3, 0, 0.4));
  const first = tagRect(board);
  const rightRect = tagRect(ghostBoard);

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
        点検の記録
      </div>
      <Tag rect={first} label="12" drop={progress(0, 0, 0.4)} distance={78} />
      <div
        style={{
          ...position({ ...ghostBoard, width: 600, height: 430 }),
          border: `4px dashed ${ink}`,
          borderRadius: 24,
          boxSizing: "border-box",
          background: "rgba(255,255,255,0.55)",
          opacity: ghost,
          transform: `scale(${0.94 + 0.06 * ghost})`,
        }}
      />
      <div
        style={{
          ...position({ x: 1080, y: 225, width: 360, height: 90 }),
          ...center,
          borderRadius: 16,
          background: ink,
          color: "#fff",
          fontFamily: japanese,
          fontSize: 52,
          fontWeight: 700,
          opacity: ghost,
          transform: `scale(${0.94 + 0.06 * ghost})`,
        }}
      >
        案内の画面
      </div>
      <Tag rect={rightRect} label="13" drop={1} distance={0} opacity={0.4 * faint} />
      <div
        style={{
          ...position({
            x: first.x - 8,
            y: first.y - 8,
            width: first.width + 16,
            height: first.height + 16,
          }),
          border: `4px solid ${pink}`,
          borderRadius: 14,
          boxSizing: "border-box",
          opacity: frames,
        }}
      />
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
        desks
      </div>
      <div
        style={{
          ...position({ x: 1680, y: 330, width: 220, height: 250 }),
          ...center,
          color: pink,
          fontFamily: japanese,
          fontSize: 220,
          fontWeight: 700,
          opacity: Math.min(1, question * 1.5),
          transform: `scale(${0.94 + 0.06 * question})`,
        }}
      >
        ?
      </div>
    </div>
  );
}
