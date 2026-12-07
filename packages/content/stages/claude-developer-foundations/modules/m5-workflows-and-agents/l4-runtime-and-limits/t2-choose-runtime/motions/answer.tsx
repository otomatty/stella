// 文と動きの対応 (答え)
// 0 「答えは A です。」A に緑の○。
// 1 「ループは Anthropic に任せ、ツールは自社のサンドボックスで動かせます。」左に「ループ: Anthropic」「ツール: 自社」の札。
// 2 「B は、クラウド環境のツールが Anthropic 側で動くので、違います。」B に赤の✕。
// 3 「C は、ループの運用を自社で引き受けるので、違います。」C に赤の✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/parts";
import { CaseView, items } from "./lib/quiz-view";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.2, 4.6, 4.2, 3.6]);
  return (
    <Stage>
      <CaseView loop={progress(at(1), 0.8, 0.4)} tool={progress(at(1), 1.6, 0.4)} />
      <Choices
        items={items}
        correct={0}
        answer={progress(at(0), 0, 0.4)}
        rejects={[0, progress(at(2), 1.4, 0.3), progress(at(3), 1.2, 0.3)]}
      />
    </Stage>
  );
}
