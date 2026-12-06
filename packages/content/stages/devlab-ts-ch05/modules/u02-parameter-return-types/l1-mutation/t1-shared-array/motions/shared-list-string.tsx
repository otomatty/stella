// B 名札と紐。手は出さない。ステージの部品は shared-list-parts.tsx。
//
// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「受付の一覧に、seats の名札が紐でつながっています。」青の名札が左に出て、紐が 0.5 秒で留め具の左へ伸びる。
// 1 「関数を呼ぶと、takenSeats の名札も同じ一覧につながります。」紫の名札が右に出て、紐が同じ留め具の右へ伸びる。
// 2 「一覧の写しは作られません。」クリップボードをピンクの枠 (4px) で囲み、机の前面に「一覧は 1 枚」。
// 3 「紐を新しい紙につなぎ替えて 12 を書いても、元の一覧は 5 のままです。」枠と文を外す。右に 2 枚目 (紙に 12)。
//   紫の紐の端が 2 枚目の留め具へつなぎ替わり、紫の名札は右へ少し動く。
// 4 「同じ一覧に書き足せば、受付の一覧に 12 が残ります。」2 枚目が消え、紫の紐が元の留め具へ戻る。
//   紙が「5」から「5, 12」になり、青の名札をピンクの枠で一度囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: クリップボード [783,125,355,520]、青の名札 [330,300,220,90]、紐 [550,190,230,150]。
// 1: 0 に紫の名札 [1370,300,304,90]、紐 [1140,190,230,150]。
// 2: 1 に枠 [773,115,375,540]、「一覧は 1 枚」 [660,760,600,70] を追加。
// 3: 枠と文を外す。2 枚目 [1262,229,284,416]、紫の名札 [1580,330,304,90]、紐の端は 2 枚目の留め具 [1440,265]。
// 4: 2 枚目を外し、紫の名札と紐は 1 と同じ位置へ。青の名札の枠 [320,290,240,110]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  clip,
  ease,
  lerp,
  ListStage,
  PinkFrame,
  secondClip,
  Tag,
  useListTimeline,
  violet,
} from "./shared-list-parts";

const blueTag = { x: 330, y: 300, width: 220 };
const violetTag = { x: 1370, y: 300, width: 304 };
const violetTagAway = { x: 1580, y: 330 };
const KNOT = 18;

/** 名札 (from) から留め具 (to) へ、ゆるくたるむ曲線。draw は伸びた割合。 */
function Cord({
  from,
  to,
  color,
  draw,
}: {
  from: { x: number; y: number };
  to: { x: number; y: number };
  color: string;
  draw: number;
}) {
  const sag = 70 + Math.abs(to.x - from.x) * 0.12;
  const mx = (from.x + to.x) / 2;
  const my = Math.max(from.y, to.y) + sag;
  const d = `M ${from.x} ${from.y} Q ${mx} ${my} ${to.x} ${to.y}`;
  // 2 次ベジェの終点側の位置 (draw まで伸びた先端)。
  const u = draw;
  const tipX = (1 - u) ** 2 * from.x + 2 * (1 - u) * u * mx + u ** 2 * to.x;
  const tipY = (1 - u) ** 2 * from.y + 2 * (1 - u) * u * my + u ** 2 * to.y;
  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      style={{ position: "absolute", left: 0, top: 0 }}
      aria-hidden="true"
    >
      <path
        d={d}
        pathLength={1}
        strokeDasharray="1 1"
        strokeDashoffset={1 - draw}
        stroke={color}
        strokeWidth={6}
        strokeLinecap="round"
        fill="none"
      />
      {draw > 0.02 && <circle cx={tipX} cy={tipY} r={KNOT / 2} fill={color} />}
    </svg>
  );
}

export default function SharedListString({ beats }: MotionProps) {
  const t = useListTimeline(beats);
  const p = t.progress;
  const blueDraw = ease(p(0, 0.5, 0.3));
  const violetDraw = ease(p(1, 0.5, 0.3));
  const a = t.away;
  const vx = lerp(violetTag.x, violetTagAway.x, a);
  const vy = lerp(violetTag.y, violetTagAway.y, a);
  const end = { x: lerp(clip.x + 24, secondClip.x + 20, a), y: lerp(clip.y, secondClip.y, a) };
  return (
    <ListStage t={t}>
      <Cord
        from={{ x: blueTag.x + blueTag.width, y: blueTag.y + 45 }}
        to={{ x: clip.x - 24, y: clip.y }}
        color={blue}
        draw={blueDraw}
      />
      <Cord from={{ x: vx, y: vy + 45 }} to={end} color={violet} draw={violetDraw} />
      <Tag name="seats" {...blueTag} color={blue} show={p(0, 0.3, 0)} />
      <Tag
        name="takenSeats"
        x={vx}
        y={vy}
        width={violetTag.width}
        color={violet}
        show={p(1, 0.3, 0)}
      />
      <PinkFrame
        x={blueTag.x - 10}
        y={blueTag.y - 10}
        width={blueTag.width + 20}
        height={110}
        opacity={t.blueFrame}
        radius={28}
      />
    </ListStage>
  );
}
