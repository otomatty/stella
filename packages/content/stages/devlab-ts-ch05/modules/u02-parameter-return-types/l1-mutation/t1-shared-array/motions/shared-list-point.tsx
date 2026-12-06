// D 指さしの印だけ。腕と画面の端まで伸びる袖は出さない (手と袖口 30px だけを切り抜く)。
// ステージの部品は shared-list-parts.tsx。
//
// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「受付には、座席の一覧が 1 枚あります。」青の手が指す位置の 40px 手前から 0.4 秒で寄りながら現れ、クリップボードの左を指す。札 seats。
// 1 「関数を呼ぶと、もう一人が同じ一覧を指します。」紫の手が右に現れ、同じクリップボードを指す。札 takenSeats。
// 2 「一覧の写しは作られません。」クリップボードをピンクの枠 (4px) で囲み、机の前面に「一覧は 1 枚」。
// 3 「新しい紙に 12 を書いても、元の一覧は 5 のままです。」枠と文を外す。右に 2 枚目 (紙に 12)。紫の手と札が 2 枚目の右へ移る。
// 4 「同じ一覧に書き足せば、受付からも 12 が見えます。」2 枚目が消え、紫の手と札が元の位置へ戻る。
//   紙が「5」から「5, 12」になり、青の手と札をピンクの枠で一度囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: クリップボード [783,125,355,520]、青の手 [532,330,231,125]、札 seats [507,471,180,64]。
// 1: 0 に紫の手 [1158,330,231,125]、札 takenSeats [1158,471,250,64]。
// 2: 1 に枠 [773,115,375,540]、「一覧は 1 枚」 [660,760,600,70] を追加。
// 3: 枠と文を外す。2 枚目 [1262,229,284,416]、紫の手 [1566,330,231,125]、札 [1566,471,250,64]。
// 4: 2 枚目を外し、紫の手と札は 1 と同じ位置へ。青の手と札の枠 [497,320,200,225]。

import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import handBlue from "../assets/art/hand-blue.png";
import handViolet from "../assets/art/hand-violet.png";
import {
  blue,
  board,
  ease,
  lerp,
  ListStage,
  PinkFrame,
  second,
  secondSize,
  Tag,
  useListTimeline,
  violet,
} from "./shared-list-parts";

const S = 0.7;
const CROP = 330; // 元画像で残す幅 (手 + 袖口 30px)
const W = CROP * S;
const H = 178 * S;
const TOP = 330;
const TAG_Y = TOP + H + 16;
const blueX = board.x - 20 - W;
const violetHome = board.x + board.width + 20;
const violetAway = second.x + secondSize.width + 20;

function Hand({
  src,
  x,
  side,
  show,
}: {
  src: string;
  x: number;
  side: "blue" | "violet";
  show: number;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: TOP,
        width: W,
        height: H,
        overflow: "hidden",
        borderRadius: side === "blue" ? "24px 0 0 24px" : "0 24px 24px 0",
        opacity: show,
      }}
    >
      <Img
        src={src}
        alt=""
        style={{
          position: "absolute",
          top: 0,
          left: side === "blue" ? -(520 - CROP) * S : 0,
          width: 520 * S,
          height: H,
          maxWidth: "none",
        }}
      />
    </div>
  );
}

export default function SharedListPoint({ beats }: MotionProps) {
  const t = useListTimeline(beats);
  const p = t.progress;
  const blueIn = p(0, 0.4, 0.3);
  const violetIn = p(1, 0.4, 0);
  const bx = blueX - 40 * (1 - ease(blueIn));
  const away = ease(t.away);
  const vx = lerp(violetHome, violetAway, away) + 40 * (1 - ease(violetIn));
  const vShow = Math.min(1, violetIn * 1.2);
  return (
    <ListStage t={t}>
      <Hand src={handBlue} x={bx} side="blue" show={blueIn} />
      <Tag
        name="seats"
        x={blueX + (W - 180) / 2}
        y={TAG_Y}
        width={180}
        height={64}
        fontSize={34}
        color={blue}
        show={p(0, 0.3, 0.6)}
      />
      <Hand src={handViolet} x={vx} side="violet" show={vShow} />
      <Tag
        name="takenSeats"
        x={vx + (W - 250) / 2}
        y={TAG_Y}
        width={250}
        height={64}
        fontSize={34}
        color={violet}
        show={p(1, 0.3, 0.4)}
      />
      <PinkFrame
        x={blueX - 10}
        y={TOP - 10}
        width={W + 20}
        height={H + 16 + 64 + 20}
        opacity={t.blueFrame}
      />
    </ListStage>
  );
}
