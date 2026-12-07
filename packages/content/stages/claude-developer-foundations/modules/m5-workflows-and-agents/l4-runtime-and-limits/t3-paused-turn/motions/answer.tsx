// 文と動きの対応 (答え)
// 0 「答えは A です。」A に緑の○。
// 1 「応答の content を、中身を変えずに assistant として足します。」左に「足す: そのまま」「tools: 同じ」の札。
// 2 「B は、応答を書き直して user の発言にするので、違います。」B に赤い✕。
// 3 「C は、途中の応答を完了とみなすので、違います。」C に赤い✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/parts";
import { CaseView, items } from "./lib/quiz-view";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.2, 4.4, 4.2, 3.6]);
  return (
    <Stage>
      <CaseView content={progress(at(1), 0.8, 0.4)} tools={progress(at(1), 1.6, 0.4)} />
      <Choices
        items={items}
        correct={0}
        answer={progress(at(0), 0, 0.4)}
        rejects={[0, progress(at(2), 1.4, 0.3), progress(at(3), 1.2, 0.3)]}
      />
    </Stage>
  );
}
