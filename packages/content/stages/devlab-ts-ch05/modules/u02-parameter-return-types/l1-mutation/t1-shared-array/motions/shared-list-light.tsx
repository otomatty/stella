// E 2 色の明かり。手は出さない。ステージの部品は shared-list-parts.tsx。
//
// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「受付には、座席の一覧が 1 枚あります。」左上の青の器具の明かりがつき、光の帯が 0.4 秒でクリップボードへ届く。縁が青く光る。
// 1 「関数を呼ぶと、もう 1 つの明かりが同じ一覧を照らします。」右上の紫の器具の明かりがつき、同じクリップボードを照らす。縁は左半分が青、右半分が紫。
// 2 「一覧の写しは作られません。」クリップボードをピンクの枠 (4px) で囲み、机の前面に「一覧は 1 枚」。
// 3 「明かりを新しい紙に向けて 12 を書いても、元の一覧は 5 のままです。」枠と文を外す。右に 2 枚目 (紙に 12)。
//   紫の光の帯の先が 2 枚目へ動き (器具の向きも回る)、2 枚目に紫の縁。元の縁は青だけ。
// 4 「同じ一覧に書き足せば、受付からも 12 が見えます。」2 枚目が消え、紫の光が元へ戻る。
//   紙が「5」から「5, 12」になり、青の器具と札をピンクの枠で一度囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: クリップボード [783,125,355,520]、青の器具 [275,40,110,80]、札 seats [100,150,220,90]、光の帯 [330,80,700,560]、縁 [775,117,371,536]。
// 1: 0 に紫の器具 [1535,40,110,80]、札 takenSeats [1590,150,304,90]、光の帯 [960,80,630,560]。
// 2: 1 に枠 [773,115,375,540]、「一覧は 1 枚」 [660,760,600,70] を追加。
// 3: 枠と文を外す。2 枚目 [1262,229,284,416]、紫の光の帯の先は 2 枚目 [1262,229,284,416]。
// 4: 2 枚目を外し、紫の光は 1 と同じ位置へ。青の器具と札の枠 [80,25,330,230]。

import type { MotionProps } from "../../../../../../../remotion/motions";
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

const blueSrc = { x: 330, y: 80 };
const violetSrc = { x: 1590, y: 80 };
const blueAim = { x: board.x + 90, y: 385 };
const violetAim = { x: board.x + board.width - 90, y: 385 };
const secondAim = { x: second.x + secondSize.width / 2, y: second.y + secondSize.height / 2 };
const BEAM_HALF = 180;

function Beam({
  id,
  from,
  to,
  color,
  amount,
}: {
  id: string;
  from: { x: number; y: number };
  to: { x: number; y: number };
  color: string;
  amount: number;
}) {
  const end = { x: lerp(from.x, to.x, amount), y: lerp(from.y, to.y, amount) };
  const len = Math.hypot(to.x - from.x, to.y - from.y);
  const nx = -(to.y - from.y) / len;
  const ny = (to.x - from.x) / len;
  const near = 22;
  const far = BEAM_HALF * amount;
  const pts = [
    [from.x + nx * near, from.y + ny * near],
    [from.x - nx * near, from.y - ny * near],
    [end.x - nx * far, end.y - ny * far],
    [end.x + nx * far, end.y + ny * far],
  ]
    .map(([x, y]) => `${x},${y}`)
    .join(" ");
  return (
    <>
      <defs>
        <linearGradient
          id={id}
          gradientUnits="userSpaceOnUse"
          x1={from.x}
          y1={from.y}
          x2={to.x}
          y2={to.y}
        >
          <stop offset="0" stopColor={color} stopOpacity={0.35} />
          <stop offset="1" stopColor={color} stopOpacity={0.12} />
        </linearGradient>
      </defs>
      <polygon points={pts} fill={`url(#${id})`} opacity={Math.min(1, amount * 3)} />
    </>
  );
}

function Fixture({
  at,
  aim,
  color,
  show,
}: {
  at: { x: number; y: number };
  aim: { x: number; y: number };
  color: string;
  show: number;
}) {
  const angle = (Math.atan2(aim.y - at.y, aim.x - at.x) * 180) / Math.PI;
  return (
    <g opacity={show}>
      <rect x={at.x - 6} y={0} width={12} height={at.y - 10} fill={color} />
      <g transform={`translate(${at.x} ${at.y}) rotate(${angle})`}>
        <rect x={-50} y={-26} width={70} height={52} rx={10} fill={color} />
        <polygon points="20,-26 48,-40 48,40 20,26" fill={color} />
      </g>
    </g>
  );
}

function Rim({
  color,
  x,
  y,
  width,
  height,
  half,
  opacity,
}: {
  color: string;
  x: number;
  y: number;
  width: number;
  height: number;
  half: "left" | "right" | "all";
  opacity: number;
}) {
  const clipPath =
    half === "left" ? "inset(0 50% 0 0)" : half === "right" ? "inset(0 0 0 50%)" : undefined;
  return (
    <div
      style={{
        position: "absolute",
        left: x - 8,
        top: y - 8,
        width: width + 16,
        height: height + 16,
        boxSizing: "border-box",
        border: `8px solid ${color}`,
        borderRadius: 36,
        opacity: opacity * 0.5,
        clipPath,
      }}
    />
  );
}

export default function SharedListLight({ beats }: MotionProps) {
  const t = useListTimeline(beats);
  const p = t.progress;
  const blueOn = ease(p(0, 0.4, 0.3));
  const violetOn = ease(p(1, 0.4, 0.1));
  const a = ease(t.away);
  const vAim = {
    x: lerp(violetAim.x, secondAim.x, a),
    y: lerp(violetAim.y, secondAim.y, a),
  };
  const onOriginal = violetOn * (1 - a);
  return (
    <ListStage t={t}>
      <Rim color={blue} {...board} half="left" opacity={blueOn} />
      <Rim color={blue} {...board} half="right" opacity={blueOn * (1 - onOriginal)} />
      <Rim color={violet} {...board} half="right" opacity={onOriginal} />
      <Rim
        color={violet}
        x={second.x}
        y={second.y}
        width={secondSize.width}
        height={secondSize.height}
        half="all"
        opacity={a * t.shown}
      />
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", left: 0, top: 0 }}
        aria-hidden="true"
      >
        <Beam id="beam-blue" from={blueSrc} to={blueAim} color={blue} amount={blueOn} />
        <Beam id="beam-violet" from={violetSrc} to={vAim} color={violet} amount={violetOn} />
        <Fixture at={blueSrc} aim={blueAim} color={blue} show={p(0, 0.3, 0)} />
        <Fixture at={violetSrc} aim={vAim} color={violet} show={p(1, 0.3, 0)} />
      </svg>
      <Tag name="seats" x={100} y={150} width={220} color={blue} show={p(0, 0.3, 0.2)} />
      <Tag name="takenSeats" x={1590} y={150} width={304} color={violet} show={p(1, 0.3, 0.2)} />
      <PinkFrame x={80} y={25} width={330} height={230} opacity={t.blueFrame} />
    </ListStage>
  );
}
