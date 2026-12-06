// C 人物を立たせる。机の後ろに青と紫の人物が立ち、クリップボードを指す。
// 背景 → 人物 → 机の天板から下 (もう一度重ねる) → クリップボード の順に描き、腰の切り口を机で隠す。
// 共通の部品 (Paper / Tag / PinkFrame / 時刻) は shared-list-parts.tsx。配置は全体を画面の中央へ寄せた独自のもの。
//
// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「受付には、座席の一覧が 1 枚あります。」背景とクリップボード (紙に 5)。青い人が左から 0.6 秒で入り、指先が枠の 17px 手前で止まる。札 seats。
// 1 「関数を呼ぶと、もう一人が同じ一覧を指します。」紫の人が右から入り、同じクリップボードを右から指す。札 takenSeats。
// 2 「一覧の写しは作られません。」クリップボードをピンクの枠 (4px) で囲み、机の前面に「一覧は 1 枚」。
// 3 「新しい紙に 12 を書いても、元の一覧は 5 のままです。」枠と文を外す。紫の人が右へ下がり、空いた所に 2 枚目 (0.7 倍、紙に 12)。紫の指先は 2 枚目の右の枠の手前。
// 4 「同じ一覧に書き足せば、受付からも 12 が見えます。」2 枚目が消え、紫の人が戻る。紙が「5, 12」になり、青の人の側をピンクの枠で一度囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (人物は 0.9 倍で 477×504、上端 150。天板の上端 y 644 より下端が 10px 下)
// 0: クリップボード [638,125,355,520]、青の人 [145,150,477,504]、札 seats [415,505,180,64]。
// 1: 0 に紫の人 [1010,150,477,504]、札 takenSeats [1020,505,210,64]。
// 2: 1 に枠 [626,113,379,544]、「一覧は 1 枚」 [660,760,600,70] を追加。
// 3: 枠と文を外す。2 枚目 [1033,281,248,364]、紫の人 [1298,150,477,504]、札 [1308,505,210,64]。
// 4: 2 枚目を外し、紫の人と札は 1 と同じ位置へ。青の人の枠 [135,140,497,524]。

import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import clipboard from "../assets/art/clipboard.png";
import desk from "../assets/art/reception-desk.png";
import personBlue from "../assets/art/person-blue.png";
import personViolet from "../assets/art/person-violet.png";
import {
  blue,
  ease,
  lerp,
  Paper,
  PinkFrame,
  Tag,
  useListTimeline,
  violet,
} from "./shared-list-parts";

const DESK_TOP = 644; // 背景画像の天板の上端 (実測)
const S = 0.9;
const PW = 530 * S;
const PH = 560 * S;
const PTOP = DESK_TOP + 10 - PH; // 腰の切り口は天板の下に隠れる
const GAP = 17; // 指先と枠の間
const B = { x: 638, y: 125, width: 355, height: 520 };
const S2 = { x: 1033, scale: 0.7 };
const S2W = B.width * S2.scale;
const S2H = B.height * S2.scale;
const S2Y = B.y + B.height - S2H;
const blueX = B.x - GAP - 529 * S;
const violetHome = B.x + B.width + GAP;
const violetAway = S2.x + S2W + GAP;
const OFF = 700;

export default function SharedListPeople({ beats }: MotionProps) {
  const t = useListTimeline(beats);
  const p = t.progress;
  const bIn = ease(p(0, 0.6, 0));
  const vIn = ease(p(1, 0.6, 0));
  const bx = blueX - OFF * (1 - bIn);
  const away = ease(t.away);
  const vx = lerp(violetHome, violetAway, away) + OFF * (1 - vIn);
  const second = p(3, 0.3, 0.6) * (1 - p(4, 0.3));
  const tagY = 505;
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
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 1920,
          height: 960,
          opacity: t.intro,
        }}
      />
      <Img
        src={personBlue}
        alt=""
        style={{ position: "absolute", left: bx, top: PTOP, width: PW, height: PH }}
      />
      <Img
        src={personViolet}
        alt=""
        style={{ position: "absolute", left: vx, top: PTOP, width: PW, height: PH }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          top: DESK_TOP,
          width: 1920,
          height: 960 - DESK_TOP,
          overflow: "hidden",
          opacity: t.intro,
        }}
      >
        <Img
          src={desk}
          alt=""
          style={{ position: "absolute", left: 0, top: -DESK_TOP, width: 1920, height: 960 }}
        />
      </div>
      <div style={{ position: "absolute", inset: 0, opacity: t.intro }}>
        <Img
          src={clipboard}
          alt=""
          style={{ position: "absolute", left: B.x, top: B.y, width: B.width, height: B.height }}
        />
        <Paper x={B.x} y={B.y}>
          <span style={{ position: "absolute", fontSize: 96, opacity: 1 - t.written }}>5</span>
          <span style={{ position: "absolute", fontSize: 84, opacity: t.written }}>5, 12</span>
        </Paper>
      </div>
      <div style={{ position: "absolute", inset: 0, opacity: second }}>
        <Img
          src={clipboard}
          alt=""
          style={{ position: "absolute", left: S2.x, top: S2Y, width: S2W, height: S2H }}
        />
        <Paper x={S2.x} y={S2Y} scale={S2.scale}>
          <span style={{ fontSize: 70 }}>12</span>
        </Paper>
      </div>
      <Tag
        name="seats"
        x={bx + 270}
        y={tagY}
        width={180}
        height={64}
        fontSize={34}
        color={blue}
        show={p(0, 0.3, 0.6)}
      />
      <Tag
        name="takenSeats"
        x={vx + 10}
        y={tagY}
        width={210}
        height={64}
        fontSize={30}
        color={violet}
        show={p(1, 0.3, 0.6)}
      />
      <PinkFrame
        x={B.x - 12}
        y={B.y - 12}
        width={B.width + 24}
        height={B.height + 24}
        opacity={t.frame}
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
          opacity: t.frame,
        }}
      >
        一覧は 1 枚
      </div>
      <PinkFrame
        x={blueX - 10}
        y={PTOP - 10}
        width={PW + 20}
        height={PH + 20}
        opacity={t.blueFrame}
      />
    </div>
  );
}
