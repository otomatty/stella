// 文と動きの対応 (左にブロックと前半を囲む破線、右に選択肢)
// 0 「答えは B です。」B に緑の○。
// 1 「配送の規則は、毎回同じ部分の、最後のブロックです。」返品と配送の 2 ブロックをピンクの破線で囲む。
// 2 「A は、配送の規則が、使い回す前半に入らないので違います。」破線が返品だけになり、A に ✕。
// 3 「C は、毎回変わるので、書き込みばかりになり、違います。」破線が 3 つ目まで広がり、C に ✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Blocks, PrefixFrame } from "./lib/blocks";
import { choices } from "./lib/choices";
import { Choices } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.6, 3.6, 4.4, 4.4]);
  const frame = progress(at(1), 0, 0.4);
  const only1 = progress(at(2), 0, 0.4);
  const all3 = progress(at(3), 0, 0.4);
  const bottom = all3 > 0 ? 2 : only1 > 0 ? 0 : 1;
  return (
    <Stage>
      <Blocks />
      <PrefixFrame bottom={bottom} amount={frame} />
      <Choices
        items={choices}
        correct={1}
        answer={progress(at(0), 0.1, 0.4)}
        rejects={[progress(at(2), 0, 0.4), 0, progress(at(3), 0, 0.4)]}
      />
    </Stage>
  );
}
