// 文と動きの対応 (場面 → やりたいこと → 問い。1 つのイラスト)
// 0 「注文サポートのチームに、三つの希望があります。」ロボット (Claude) が出る。
// 1 「一つ目は、どの作業でも日付の書式をそろえたいという希望です。」1 つ目の希望の札 (カレンダー)。
// 2 「二つ目は、報告の手順を、頼んだときに使いたいという希望です。」2 つ目の希望の札 (報告書)。
// 3 「三つ目は、承認済みの原本を、編集される前に守りたいという希望です。」3 つ目の希望の札 (鍵)。
// 4 「それぞれ、どこに置けばよいでしょうか。」ピンクの「?」。
//
// 主な矩形 [x, y, 幅, 高さ]: ロボット [190,300,560,560]、希望の札 [840,265,980,170] から 220 おき。
import type { MotionProps } from "../../../../../../../remotion/motions";
import robot from "../assets/art/robot.png";
import { Robot } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";
import { QuestionMark } from "./lib/parts";
import { WishCard } from "./lib/wishes";

export default function Wishes({ beats }: MotionProps) {
  const at = useBeats(beats, [2.6, 3.4, 3.4, 3.8, 1.8]);
  return (
    <Stage>
      <Robot src={robot} x={470} y={560} size={600} amount={progress(at(0), 0, 0.5)} />
      <WishCard index={0} amount={progress(at(1), 0.3, 0.45)} />
      <WishCard index={1} amount={progress(at(2), 0.3, 0.45)} />
      <WishCard index={2} amount={progress(at(3), 0.3, 0.45)} />
      <QuestionMark x={470} y={330} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
