// 文と動きの対応 (左に 2 回の送信、右に選択肢)
// 0 「規則に cache_control を付けて、1 回目を 12 時に送りました。」1 回目の行 (12:00) が出る。
// 1 「2 回目は、10 分あとに送りました。」間の点線と「10 分」、2 回目の行 (12:10)。
// 2 「その間に、同じ規則を送ったことはありません。」間の点線をピンクの枠で囲む。
// 3 「2 回目の扱いとして、最も適切なものは、どれでしょうか。」選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices, Focus } from "./lib/parts";
import { Gap, Send, SEND_X, SEND_Y } from "./lib/timeline";
import { progress, Stage, useBeats } from "./lib/shared";
import { choices } from "./lib/choices";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 2.0, 2.6, 3.4]);
  return (
    <Stage>
      <Send y={SEND_Y[0]} time="12:00" question="返品の質問" amount={progress(at(0), 0.2, 0.5)} />
      <Gap amount={progress(at(1), 0, 0.4)} />
      <Send y={SEND_Y[1]} time="12:10" question="配送の質問" amount={progress(at(1), 0.4, 0.5)} />
      <Focus
        x={SEND_X.fixed - 40}
        y={440}
        width={230}
        height={150}
        amount={progress(at(2), 0, 0.4) * (1 - progress(at(3), 0, 0.3))}
        dashed
      />
      <Choices
        items={choices}
        correct={1}
        amounts={[0, 1, 2].map((i) => progress(at(3), i * 0.55, 0.4))}
      />
    </Stage>
  );
}
