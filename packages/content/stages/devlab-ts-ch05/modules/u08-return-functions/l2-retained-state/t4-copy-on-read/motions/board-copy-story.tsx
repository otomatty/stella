// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「受付の板に、今日整理した棚の札が掛かっています。」札「C3」が降りてから、青の付箋 todayShelfCodes が左上に貼られる。
// 1 「この板をそのまま渡すと、足した札が記録に残ります。」紫の付箋 sheet が同じ板の右上に貼られ、札「控え」が 2 つ目のフックに掛かる。
//   2 枚の札をピンクの枠で囲む。
// 2 「そこで、渡す前に板の写しを作ります。」札「控え」と紫の付箋が消える。元の板が左に寄り、
//   右に少し小さい板が元の板から分かれて出る。写しの板にも札「C3」。
// 3 「写しに札を足しても、元の板は C3 だけです。」紫の付箋が写しの板に貼られ、札「控え」が写しの 2 つ目のフックに掛かる。
//   元の板の札「C3」をピンクの枠で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (付箋は回転前)
// 0: 板 [660,210,600,430]、札「C3」 [722,357,110,170]、青の付箋 [614,168,368,68]。
// 1: 0 に紫の付箋 [1100,168,180,68]、札「控え」 [844,357,110,170]、2 枚の札の枠 [714,349,248,186]。
// 2: 元の板 [410,210,600,430]、札「C3」 [472,357,110,170]、青の付箋 [364,168,368,68]、
//    写しの板 [1110,296,480,344]、札「C3」 [1148,433,88,136]。
// 3: 2 に紫の付箋 [1446,254,180,68]、札「控え」 [1244,433,88,136]、元の札「C3」の枠 [464,349,126,186]。

import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock, beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";
import seatTag from "../assets/art/seat-tag.png";
import tagBoard from "../assets/art/tag-board.png";

type Rect = { x: number; y: number; width: number; height: number };
type BoardPosition = { x: number; y: number; scale: number };

const blue = "#2563EB";
const violet = "#8330C7";
const pink = "#E62F9A";
const ink = "#0E0E10";
const mono = "JetBrains Mono";
const japanese = "Noto Sans JP";
const original = { x: 660, y: 210, scale: 1 };
const copyAt = { x: 1110, y: 296, scale: 0.8 };
const boardImage = { x: 0, y: 0, width: 600, height: 430 };
const tagImage = { width: 110, height: 170 };
const hookX = [117, 239];
const noteHeight = 68;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const lerp = (a: number, b: number, progress: number) => a + (b - a) * progress;
const easeOut = (progress: number) => 1 - (1 - progress) ** 3;
const easeInOut = (progress: number) => progress ** 2 * (3 - 2 * progress);

function place({ x, y, scale }: BoardPosition, rect: Rect): Rect {
  return {
    x: x + rect.x * scale,
    y: y + rect.y * scale,
    width: rect.width * scale,
    height: rect.height * scale,
  };
}

function tagRect(board: BoardPosition, hook: 0 | 1) {
  // 札の穴 (55,29) をフックの中心 (hookX,176) に合わせる。
  return place(board, { x: hookX[hook] - 55, y: 176 - 29, ...tagImage });
}

function position({ x, y, width, height }: Rect) {
  return { position: "absolute", left: x, top: y, width, height } as const;
}

const center = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

function Board({
  board,
  title,
  opacity = 1,
}: {
  board: BoardPosition;
  title: string;
  opacity?: number;
}) {
  return (
    <div style={{ opacity }}>
      <Img src={tagBoard} alt="" style={position(place(board, boardImage))} />
      <div
        style={{
          ...position(place(board, { x: 90, y: 50, width: 420, height: 70 })),
          ...center,
          color: ink,
          fontFamily: japanese,
          fontSize: 48 * board.scale,
          fontWeight: 700,
        }}
      >
        {title}
      </div>
    </div>
  );
}

function Tag({
  rect,
  label,
  drop,
  distance,
  opacity = 1,
}: {
  rect: Rect;
  label: "C3" | "控え";
  drop: number;
  distance: number;
  opacity?: number;
}) {
  const scale = rect.width / tagImage.width;
  const tag = { x: rect.x, y: rect.y - distance * (1 - easeOut(drop)), scale };
  return (
    <div style={{ opacity: Math.min(1, drop * 4) * opacity }}>
      <Img src={seatTag} alt="" style={position(place(tag, { x: 0, y: 0, ...tagImage }))} />
      <div
        style={{
          ...position(place(tag, { x: 11, y: 53, width: 88, height: 100 })),
          ...center,
          color: ink,
          fontFamily: label === "C3" ? mono : japanese,
          fontSize: (label === "C3" ? 48 : 42) * scale,
          fontWeight: label === "C3" ? 400 : 700,
        }}
      >
        {label}
      </div>
    </div>
  );
}

function Note({
  rect,
  name,
  rotation,
  opacity,
  scale = 1,
}: {
  rect: Rect;
  name: "todayShelfCodes" | "sheet";
  rotation: number;
  opacity: number;
  scale?: number;
}) {
  return (
    <div
      style={{
        ...position(rect),
        ...center,
        borderRadius: 6,
        background: name === "sheet" ? violet : blue,
        color: "#fff",
        fontFamily: mono,
        fontSize: name === "sheet" ? 44 : 36,
        fontVariantLigatures: "none",
        opacity,
        transform: `rotate(${rotation}deg) scale(${scale})`,
      }}
    >
      {name}
    </div>
  );
}

function PinkFrame({ rect, padding, opacity }: { rect: Rect; padding: number; opacity: number }) {
  return (
    <div
      style={{
        ...position({
          x: rect.x - padding,
          y: rect.y - padding,
          width: rect.width + 2 * padding,
          height: rect.height + 2 * padding,
        }),
        border: `4px solid ${pink}`,
        borderRadius: 14,
        boxSizing: "border-box",
        opacity,
      }}
    />
  );
}

export default function BoardCopyStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const elapsed = beatElapsed(beats, frame, fps);
  // 短い音声でも動きが終わるように、文内の時刻をまとめて縮める。
  const time = beatClock(beats, [1.5, 1.5, 2.0, 2.1]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);
  const nearEnd = (beat: number) => {
    const { start, end } = beats[beat];
    const length = end - start;
    return interpolate(elapsed(beat), [length * 0.84, length * 0.94], [0, 1], clamp);
  };

  const split = easeInOut(progress(2, 0.3, 0.5));
  const board = { ...original, x: original.x - 250 * split };
  // 写しの板は、元の板から分かれるように右へ出る。
  const out = easeInOut(progress(2, 0.6, 0.8));
  const copy = {
    x: lerp(410 + 60, copyAt.x, out),
    y: lerp(210 + 40, copyAt.y, out),
    scale: lerp(0.7, copyAt.scale, out),
  };
  const copyOpacity = progress(2, 0.6, 0.3);
  const leave = 1 - progress(2, 0, 0.3);
  const first = tagRect(board, 0);
  const second = tagRect(board, 1);

  const blueDrop = progress(0, 0.8, 0.4);
  const bluePress = progress(0, 1.2, 0.18);
  const violetIn = easeOut(progress(1, 0, 0.5));
  const violetOnCopy = easeOut(progress(3, 0, 0.5));
  const bothFrame = nearEnd(1) * (1 - progress(2, 0, 0.15));
  const firstFrame = nearEnd(3);

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img src={desk} alt="" style={position({ x: 0, y: 0, width: 1920, height: 960 })} />
      <Board board={copy} title="写し" opacity={copyOpacity} />
      <Board board={board} title="今日の棚" />
      <Tag rect={first} label="C3" drop={progress(0, 0, 0.4)} distance={78} />
      <Tag rect={second} label="控え" drop={progress(1, 0.5, 0.4)} distance={54} opacity={leave} />
      <Tag
        rect={tagRect(copy, 0)}
        label="C3"
        drop={progress(2, 1.3, 0.4)}
        distance={38}
        opacity={copyOpacity}
      />
      <Tag rect={tagRect(copyAt, 1)} label="控え" drop={progress(3, 0.7, 0.4)} distance={38} />
      <PinkFrame
        rect={{ ...first, width: second.x + second.width - first.x }}
        padding={8}
        opacity={bothFrame}
      />
      <PinkFrame rect={first} padding={8} opacity={firstFrame} />
      <Note
        name="todayShelfCodes"
        rect={{
          x: board.x - 46,
          y: board.y - 42 - 102 * (1 - easeOut(blueDrop)),
          width: 368,
          height: noteHeight,
        }}
        rotation={-3}
        opacity={Math.min(1, blueDrop * 4)}
        scale={1 - 0.06 * Math.sin(Math.PI * bluePress)}
      />
      <Note
        name="sheet"
        rect={{
          x: board.x + 440 + 340 * (1 - violetIn),
          y: board.y - 42,
          width: 180,
          height: noteHeight,
        }}
        rotation={3}
        opacity={Math.min(1, violetIn * 4) * leave}
      />
      <Note
        name="sheet"
        rect={{
          x: copyAt.x + 336 + 300 * (1 - violetOnCopy),
          y: copyAt.y - 42,
          width: 180,
          height: noteHeight,
        }}
        rotation={3}
        opacity={Math.min(1, violetOnCopy * 4)}
      />
    </div>
  );
}
