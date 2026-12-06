// A 付箋を貼る。手は出さない。ステージの部品は shared-list-parts.tsx。
//
// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「受付の一覧に、seats の付箋が付いています。」青の付箋が上から 0.4 秒で降り、クリップボードの左上の角に貼られる。
// 1 「関数を呼ぶと、同じ一覧に takenSeats の付箋も付きます。」紫の付箋が右から来て、右上の角に貼られる。
// 2 「一覧の写しは作られません。」クリップボードをピンクの枠 (4px) で囲み、机の前面に「一覧は 1 枚」。
// 3 「付箋を新しい紙に貼り替えて 12 を書いても、元の一覧は 5 のままです。」枠と文を外す。右に 2 枚目 (紙に 12)。
//   紫の付箋がはがれて 2 枚目の右上の角へ移る。
// 4 「同じ一覧に書き足せば、受付の一覧に 12 が残ります。」2 枚目が消え、紫の付箋が元の右上へ戻る。
//   紙が「5」から「5, 12」になり、青の付箋をピンクの枠で一度囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: クリップボード [783,125,355,520]、青の付箋 [713,230,270,80]。
// 1: 0 に紫の付箋 [1106,230,330,80]。
// 2: 1 に枠 [773,115,375,540]、「一覧は 1 枚」 [660,760,600,70] を追加。
// 3: 枠と文を外す。2 枚目 [1262,229,284,416]、紫の付箋 [1486,319,330,80]。
// 4: 2 枚目を外し、紫の付箋は 1 と同じ位置へ。青の付箋の枠 [703,220,290,100]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  ease,
  lerp,
  ListStage,
  mono,
  PinkFrame,
  second,
  secondSize,
  useListTimeline,
  violet,
  board,
} from "./shared-list-parts";

const H = 80;
const blueNote = { x: board.x - 70, y: board.y + 105, width: 270, rot: -3 };
const violetHome = { x: board.x + board.width - 20 - 12, y: board.y + 105, width: 330, rot: 3 };
const violetAway = {
  x: second.x + secondSize.width - 20 - 12,
  y: second.y + 90,
  width: 330,
  rot: 3,
};

function Note({
  name,
  x,
  y,
  width,
  rot,
  color,
  lift = 0,
  opacity,
  scale,
}: {
  name: string;
  x: number;
  y: number;
  width: number;
  rot: number;
  color: string;
  lift?: number;
  opacity: number;
  scale: number;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y - lift,
        width,
        height: H,
        borderRadius: 6,
        background: color,
        color: "#fff",
        fontFamily: mono,
        fontSize: 40,
        lineHeight: `${H}px`,
        textAlign: "center",
        fontVariantLigatures: "none",
        opacity,
        transform: `rotate(${rot}deg) scale(${scale})`,
      }}
    >
      {name}
    </div>
  );
}

// 貼られた瞬間に少しだけ縮んで戻る。
const stick = (p: number) =>
  1 - 0.06 * Math.sin(Math.PI * Math.min(1, Math.max(0, (p - 0.8) / 0.2)));

export default function SharedListSticky({ beats }: MotionProps) {
  const t = useListTimeline(beats);
  const p = t.progress;
  const blueDrop = ease(p(0, 0.4, 0.3));
  const violetDrop = ease(p(1, 0.4, 0));
  // 文 3: 持ち上がって移る (0→0.4 で持ち上げ、そのあと移動)。
  const move = ease(p(3, 0.6, 0.15));
  const back = ease(p(4, 0.6, 0));
  const away = move * (1 - back);
  const lift =
    40 * Math.sin(Math.PI * Math.min(1, move)) * (1 - back) + 40 * Math.sin(Math.PI * back);
  const x = lerp(violetHome.x, violetAway.x, away);
  const y = lerp(violetHome.y, violetAway.y, away);
  const rot = lerp(
    violetHome.rot,
    8,
    Math.sin(Math.PI * Math.min(1, move)) * (1 - back) + Math.sin(Math.PI * back),
  );
  return (
    <ListStage t={t}>
      <Note
        name="seats"
        {...blueNote}
        y={blueNote.y - (1 - blueDrop) * 120}
        color={blue}
        opacity={p(0, 0.2, 0.3)}
        scale={stick(blueDrop)}
      />
      <Note
        name="takenSeats"
        x={x + (1 - violetDrop) * 400}
        y={y}
        width={violetHome.width}
        rot={rot}
        color={violet}
        lift={lift}
        opacity={p(1, 0.2, 0)}
        scale={stick(violetDrop)}
      />
      <PinkFrame
        x={blueNote.x - 10}
        y={blueNote.y - 10}
        width={blueNote.width + 20}
        height={H + 20}
        opacity={t.blueFrame}
        radius={12}
      />
    </ListStage>
  );
}
