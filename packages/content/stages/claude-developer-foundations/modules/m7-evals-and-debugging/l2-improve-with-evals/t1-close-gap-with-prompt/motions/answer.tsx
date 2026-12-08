// 文と動きの対応 (quiz と同じ配置。選択肢に○と✕)
// 0 「答えは B です。」B に緑の○。
// 1 「発送前だけ、という条件が指示にないことが原因です。」指示の札をピンクの枠で囲む。
// 2 「A は、書き方の例で、条件の抜けは直りません。」A に ✕。
// 3 「C は、回答の形をそろえるだけで、条件の抜けは直りません。」C に ✕。
// 4 「直したら、同じ 20 件で、通っていたケースも確かめます。」
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseRecord, Choices } from "./lib/choices";
import { Card, colors } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <CaseRecord focus={at(1) > 0 && at(2) <= 0 ? 2 : -1} />
      <Choices
        answer={progress(at(0), 0, 0.4)}
        rejectA={progress(at(2), 0, 0.4)}
        rejectC={progress(at(3), 0, 0.4)}
      />
      <Card
        x={560}
        y={870}
        w={800}
        h={70}
        lines={["同じ 20 件で確かめる"]}
        font={32}
        fill={colors.soft}
        amount={progress(at(4), 0, 0.45)}
      />
    </Stage>
  );
}
