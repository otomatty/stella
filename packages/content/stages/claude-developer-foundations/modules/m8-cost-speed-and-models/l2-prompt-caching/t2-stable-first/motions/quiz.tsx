// 文と動きの対応 (左に system と messages のブロック、右に選択肢)
// 0 「注文サポートの system には、3 つのブロックが並んでいます。」3 つのブロックと messages の質問が出る。
// 1 「返品と配送の規則は、毎回同じです。」青の 2 つをピンクの枠で囲む。
// 2 「受付状況は、毎回変わります。」紫の「今の受付状況」を囲む。
// 3 「cache_control の位置として、最も適切なものは、どれでしょうか。」選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Blocks } from "./lib/blocks";
import { choices } from "./lib/choices";
import { Choices } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.2, 2.2, 2.2, 4.4]);
  const same = progress(at(1), 0, 0.4) * (1 - progress(at(2), 0, 0.3));
  const change = progress(at(2), 0.1, 0.4) * (1 - progress(at(3), 0, 0.3));
  return (
    <Stage>
      <Blocks amount={progress(at(0), 0.2, 0.6)} fixedFocus={same} focus={[0, 0, change]} />
      <Choices
        items={choices}
        correct={1}
        amounts={[0, 1, 2].map((i) => progress(at(3), 0.2 + i * 0.7, 0.4))}
      />
    </Stage>
  );
}
