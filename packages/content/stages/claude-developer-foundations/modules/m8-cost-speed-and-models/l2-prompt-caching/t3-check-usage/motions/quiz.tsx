// 文と動きの対応 (左に 2 回の送信、右に usage の選択肢)
// 0 「同じ規則に cache_control を付けて、2 回送りました。」1 回目 (12:00) と 2 回目 (12:02) の行が出る。
// 1 「1 回目は、規則が書き込まれました。」1 回目の行の右に「書き込み」。
// 2 「2 回目は、別の質問を、2 分後に送りました。」2 回目の質問を紫の枠で囲む。
// 3 「2 回目の usage で、キャッシュが効いたと言えるのは、どれでしょうか。」選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { choices } from "./lib/choices";
import { Choices, Focus } from "./lib/parts";
import { Send, SEND_Y } from "./lib/sends";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [4.0, 2.6, 3.0, 4.4]);
  const ask = progress(at(2), 0.2, 0.4) * (1 - progress(at(3), 0, 0.3));
  return (
    <Stage>
      <Send
        y={SEND_Y[0]}
        time="12:00"
        question="返品の質問"
        amount={progress(at(0), 0.3, 0.5)}
        tag={{ text: "書き込み", amount: progress(at(1), 0.2, 0.4) }}
      />
      <Send y={SEND_Y[1]} time="12:02" question="配送の質問" amount={progress(at(0), 1.2, 0.5)} />
      <Focus x={620} y={SEND_Y[1] - 55} width={200} height={110} amount={ask} radius={20} />
      <Choices
        items={choices}
        correct={2}
        amounts={[0, 1, 2].map((i) => progress(at(3), 0.2 + i * 0.7, 0.4))}
      />
    </Stage>
  );
}
