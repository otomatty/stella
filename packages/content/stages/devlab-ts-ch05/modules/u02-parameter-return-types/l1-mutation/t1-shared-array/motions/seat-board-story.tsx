// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「受付の板に、使用中の席の札が掛かっています。」札「5」が降りてから、青の付箋が左上に貼られる。
// 1 「関数を呼ぶと、同じ板に takenSeats の付箋も付きます。」紫の付箋が右から同じ板の右上に貼られる。
// 2 「板の写しは作られません。」板を囲み、机の前面に「板は 1 つ」を出す。
// 3 「付箋を新しい板に貼り替えて 12 を掛けても、元の板は 5 だけです。」元の板を左に寄せ、右に空の板を出す。
//   紫の付箋を右の板に貼り替えてから札「12」を掛け、元の板の札「5」を囲む。
// 4 「同じ板に 12 を掛ければ、受付の板に残ります。」右の板と札が消え、紫の付箋が元の板へ戻る。
//   元の板の 2 つ目のフックに札「12」を掛け、札「5」「12」をまとめて囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (付箋は回転前)
// 0: 板 [660,210,600,430]、札「5」 [722,357,110,170]、青の付箋 [614,168,176,68]。
// 1: 0 に紫の付箋 [1044,168,304,68]。
// 2: 1 に枠 [650,200,620,450]、「板は 1 つ」 [660,760,600,80]。
// 3: 元の板 [410,210,600,430]、札「5」の枠 [464,349,126,186]、
//    右の板 [1110,296,480,344]、札「12」 [1160,414,88,136]、紫の付箋 [1446,254,304,68]。
// 4: 板と付箋は 1 の位置、札「12」 [844,357,110,170]、2 枚の札の枠 [714,349,248,186]。

import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock, beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";
import seatTag from "../assets/art/seat-tag.png";
import tagBoard from "../assets/art/tag-board.png";
import { blue, pink, violet } from "./shared-array-parts";

type Rect = { x: number; y: number; width: number; height: number };
type BoardPosition = { x: number; y: number; scale: number };

const ink = "#0E0E10";
const mono = "JetBrains Mono";
const japanese = "Noto Sans JP";
const original = { x: 660, y: 210, scale: 1 };
const second = { x: 1110, y: 296, scale: 0.8 };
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

function Board({ board, opacity = 1 }: { board: BoardPosition; opacity?: number }) {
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
        使用中の席
      </div>
    </div>
  );
}

function SeatTag({
  rect,
  number,
  drop,
  distance,
  opacity = 1,
}: {
  rect: Rect;
  number: 5 | 12;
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
          fontFamily: mono,
          fontSize: 56 * scale,
        }}
      >
        {number}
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
  name: "seats" | "takenSeats";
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
        background: name === "seats" ? blue : violet,
        color: "#fff",
        fontFamily: mono,
        fontSize: 44,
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

export default function SeatBoardStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const elapsed = beatElapsed(beats, frame, fps);
  // 短い音声でも札が掛かり終わるように、文内の時刻をまとめて縮める。
  const time = beatClock(beats, [1.5, 0.7, 0.4, 2.1, 1.6]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);
  const nearEnd = (beat: number) => {
    const { start, end } = beats[beat];
    const length = end - start;
    return interpolate(elapsed(beat), [length * 0.84, length * 0.94], [0, 1], clamp);
  };

  const split = easeInOut(progress(3, 0, 0.5));
  // 2 枚の板が通り道で重ならないように、左へ寄ってから右の板を出す。
  const returnBoard = easeInOut(progress(4, 0.18, 0.5));
  const board = { ...original, x: original.x - 250 * split * (1 - returnBoard) };
  const secondOpacity = progress(3, 0.36, 0.26) * (1 - progress(4, 0, 0.28));
  const five = tagRect(board, 0);
  const twelve = tagRect(board, 1);

  const blueDrop = progress(0, 0.8, 0.4);
  const bluePress = progress(0, 1.2, 0.18);
  const violetIn = easeOut(progress(1, 0, 0.5));
  const lift = easeOut(progress(3, 0.4, 0.22));
  const move = easeInOut(progress(3, 0.62, 0.5));
  const land = easeInOut(progress(3, 1.12, 0.18));
  const returnNote = easeInOut(progress(4, 0, 0.65));
  const away = move * (1 - returnNote);
  const raised = 64 * (lift - land) + 64 * Math.sin(Math.PI * returnNote);
  const sameBoardFrame = progress(2, 0, 0.25) * (1 - progress(3, 0, 0.15));
  const fiveFrame = nearEnd(3) * (1 - progress(4, 0, 0.18));

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img src={desk} alt="" style={position({ x: 0, y: 0, width: 1920, height: 960 })} />
      <Board board={board} />
      <Board board={second} opacity={secondOpacity} />
      <SeatTag rect={five} number={5} drop={progress(0, 0, 0.4)} distance={78} />
      <SeatTag
        rect={tagRect(second, 0)}
        number={12}
        drop={progress(3, 1.35, 0.4)}
        distance={54}
        opacity={secondOpacity}
      />
      <SeatTag rect={twelve} number={12} drop={progress(4, 0.7, 0.4)} distance={38} />
      <PinkFrame rect={place(board, boardImage)} padding={10} opacity={sameBoardFrame} />
      <PinkFrame rect={five} padding={8} opacity={fiveFrame} />
      <PinkFrame
        rect={{ ...five, width: twelve.x + twelve.width - five.x }}
        padding={8}
        opacity={nearEnd(4)}
      />
      <div
        style={{
          ...position({ x: 660, y: 760, width: 600, height: 80 }),
          ...center,
          color: "#fff",
          fontFamily: japanese,
          fontSize: 64,
          fontWeight: 700,
          opacity: sameBoardFrame,
        }}
      >
        板は 1 つ
      </div>
      <Note
        name="seats"
        rect={{
          x: board.x - 46,
          y: board.y - 42 - 102 * (1 - easeOut(blueDrop)),
          width: 176,
          height: noteHeight,
        }}
        rotation={-3}
        opacity={Math.min(1, blueDrop * 4)}
        scale={1 - 0.06 * Math.sin(Math.PI * bluePress)}
      />
      <Note
        name="takenSeats"
        rect={{
          x: lerp(board.x + 384, second.x + 336, away) + 516 * (1 - violetIn),
          y: lerp(board.y, second.y, away) - 42 - raised,
          width: 304,
          height: noteHeight,
        }}
        rotation={3 + raised / 10}
        opacity={Math.min(1, violetIn * 4)}
      />
    </div>
  );
}
