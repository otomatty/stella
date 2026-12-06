// 画像 (assets/art/*.png) は Codex の組み込みの画像生成で作った (2026-12-06)。ここでは動かすだけ。
//
// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「受付には、座席の一覧が 1 枚あります。」背景とクリップボード (紙に 5) を出す。
//   青い袖の手が左から 0.6 秒で入り、クリップボードを指す。手の下に札 seats (青)。
// 1 「関数を呼ぶと、もう一人が同じ一覧を指します。」紫の袖の手が右から入り、同じクリップボードを指す。札 takenSeats (紫)。
// 2 「一覧の写しは作られません。」クリップボードをピンクの枠 (4px) で囲み、机の前面に「一覧は 1 枚」。
// 3 「新しい紙に 12 を書いても、元の一覧は 5 のままです。」枠と文を外す。右に 2 枚目のクリップボード (紙に 12) が出て、
//   紫の手がそちらへ移る。元の紙は 5 のまま。
// 4 「同じ一覧に書き足せば、受付からも 12 が見えます。」2 枚目が消え、紫の手が元の一覧へ戻る。
//   元の紙が「5」から「5, 12」になり、青い手の側をピンクの枠で一度囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: クリップボード [783,125,355,520]、青い手 [353,338,416,142]、札 seats [530,505,220,90]。
//    青の袖の矩形 [0,368,473,99] (手の画像の後ろ。x は手の動きに合わせて右端だけ伸びる)。
// 1: 0 に紫の手 [1149,338,416,142]、札 takenSeats [1159,505,304,90]、紫の袖の矩形 [1421,368,499,99] を追加。
// 2: 1 に枠 [773,115,375,540]、「一覧は 1 枚」 [660,760,600,70] を追加。
// 3: 枠と文を外す。2 枚目 [1262,229,284,416]、紫の手 [1559,338,416,142]、札 [1561,505,304,90]、紫の袖の矩形 [1831,368,89,99]。
// 4: 2 枚目を外し、紫の手と札は 1 と同じ位置へ。青い手の側の枠 [330,320,450,290]。

import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import clipboard from "../assets/art/clipboard.png";
import handBlue from "../assets/art/hand-blue.png";
import handViolet from "../assets/art/hand-violet.png";
import desk from "../assets/art/reception-desk.png";
import { blue, pink, useBeatProgress, violet } from "./shared-array-parts";

const ink = "#0E0E10";
const mono = "JetBrains Mono";
// 1 枚目のクリップボード (355×520)。下端が机の天板 (y 645) に乗る。
const board = { x: 783, y: 125, width: 355, height: 520 };
// 2 枚目は 0.8 倍。右に置くので、紫の袖が画面の端に残る大きさにする。
const second = { x: 1262, y: 229, scale: 0.8 };
const HAND_SCALE = 0.8;
const hand = { width: 520 * HAND_SCALE, height: 178 * HAND_SCALE, top: 338 };
// 指先がクリップボードの枠から 17px 離れる位置。
const blueHand = { from: -hand.width, to: 353 };
const violetHand = { from: 1920, home: 1149, away: 1559 };
// 袖の上下は画像の画素から実測 (画像の y 38〜161)。袖を画面の端まで伸ばす矩形に使う。
const sleeve = { top: hand.top + 38 * HAND_SCALE, height: 124 * HAND_SCALE };
const tagY = 505;
const tagHeight = 90;

const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const ease = (p: number) => 1 - (1 - p) ** 3;

function Tag({
  name,
  x,
  width,
  color,
  show,
}: {
  name: string;
  x: number;
  width: number;
  color: string;
  show: number;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: tagY,
        width,
        height: tagHeight,
        borderRadius: 20,
        background: color,
        color: "#fff",
        fontFamily: mono,
        fontSize: 44,
        lineHeight: `${tagHeight}px`,
        textAlign: "center",
        fontVariantLigatures: "none",
        opacity: show,
        transform: `scale(${0.94 + 0.06 * show})`,
      }}
    >
      {name}
    </div>
  );
}

function Paper({
  x,
  y,
  scale = 1,
  children,
}: {
  x: number;
  y: number;
  scale?: number;
  children: React.ReactNode;
}) {
  // 紙の内側は、クリップボード画像の (27,97)〜(325,493)。
  return (
    <div
      style={{
        position: "absolute",
        left: x + 27 * scale,
        top: y + 97 * scale,
        width: 298 * scale,
        height: 396 * scale,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: ink,
        fontFamily: mono,
        fontVariantLigatures: "none",
      }}
    >
      {children}
    </div>
  );
}

export default function SharedListStory({ beats }: MotionProps) {
  const progress = useBeatProgress(beats);
  const intro = progress(0);
  const blueIn = ease(progress(0, 0.6, 0.35));
  const violetIn = ease(progress(1, 0.6, 0));
  const frame = progress(2) * (1 - progress(3, 0.3));
  const secondIn = progress(3, 0.4, 0.3);
  const secondOut = progress(4, 0.3);
  const violetAway = ease(progress(3, 0.6, 0));
  const violetBack = ease(progress(4, 0.6, 0));
  const shown = secondIn * (1 - secondOut);
  const violetX = lerp(
    lerp(lerp(violetHand.from, violetHand.home, violetIn), violetHand.away, violetAway),
    violetHand.home,
    violetBack,
  );
  const written = progress(4, 0.4, 0.5);
  // 青い手の側を、手が戻ったあとで一度だけ囲む。
  const blueFrame = progress(4, 0.25, 0.9) * (1 - progress(4, 0.3, 1.5));
  const blueX = lerp(blueHand.from, blueHand.to, blueIn);
  const tipOfViolet = violetX + 2;

  return (
    <div
      style={{
        position: "relative",
        width: 1920,
        height: 1080,
        background: "#fff",
        overflow: "hidden",
      }}
    >
      <Img
        src={desk}
        alt=""
        style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 960, opacity: intro }}
      />
      <div style={{ position: "absolute", inset: 0, opacity: intro }}>
        <Img
          src={clipboard}
          alt=""
          style={{
            position: "absolute",
            left: board.x,
            top: board.y,
            width: board.width,
            height: board.height,
          }}
        />
        <Paper x={board.x} y={board.y}>
          <span style={{ position: "absolute", fontSize: 96, opacity: 1 - written }}>5</span>
          <span style={{ position: "absolute", fontSize: 84, opacity: written }}>5, 12</span>
        </Paper>
      </div>
      <div
        style={{
          position: "absolute",
          left: board.x - 12,
          top: board.y - 12,
          width: board.width + 24,
          height: board.height + 24,
          boxSizing: "border-box",
          border: `4px solid ${pink}`,
          borderRadius: 28,
          opacity: frame,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          width: 1920,
          top: 760,
          textAlign: "center",
          color: "#fff",
          fontSize: 64,
          fontWeight: 700,
          opacity: frame,
        }}
      >
        一覧は 1 枚
      </div>
      <div style={{ position: "absolute", inset: 0, opacity: shown }}>
        <Img
          src={clipboard}
          alt=""
          style={{
            position: "absolute",
            left: second.x,
            top: second.y,
            width: board.width * second.scale,
            height: board.height * second.scale,
          }}
        />
        <Paper x={second.x} y={second.y} scale={second.scale}>
          <span style={{ fontSize: 80 }}>12</span>
        </Paper>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: sleeve.top,
          width: Math.max(0, blueX + 150 * HAND_SCALE),
          height: sleeve.height,
          background: blue,
        }}
      />
      <Img
        src={handBlue}
        alt=""
        style={{
          position: "absolute",
          left: blueX,
          top: hand.top,
          width: hand.width,
          height: hand.height,
        }}
      />
      <Tag name="seats" x={530} width={220} color={blue} show={progress(0, 0.3, 0.95)} />
      <div
        style={{
          position: "absolute",
          left: violetX + 340 * HAND_SCALE,
          top: sleeve.top,
          width: 1920,
          height: sleeve.height,
          background: violet,
        }}
      />
      <Img
        src={handViolet}
        alt=""
        style={{
          position: "absolute",
          left: violetX,
          top: hand.top,
          width: hand.width,
          height: hand.height,
        }}
      />
      <Tag
        name="takenSeats"
        x={tipOfViolet + 8}
        width={304}
        color={violet}
        show={progress(1, 0.3, 0.65)}
      />
      <div
        style={{
          position: "absolute",
          left: 330,
          top: 320,
          width: 450,
          height: 290,
          boxSizing: "border-box",
          border: `4px solid ${pink}`,
          borderRadius: 28,
          opacity: blueFrame,
        }}
      />
    </div>
  );
}
