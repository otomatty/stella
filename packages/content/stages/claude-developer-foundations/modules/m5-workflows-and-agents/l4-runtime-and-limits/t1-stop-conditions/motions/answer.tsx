// 文と動きの対応 (答え)
// 0 「答えは B です。」B に緑の○。
// 1 「subtype を見て、費用の上限で止まったと画面に出します。」左の画面の表示に「費用の上限で中断」が出る。
// 2 「result は success のときだけなので、A は違います。」札に点線の result の行が出て、A に赤の✕。
// 3 「subtype を見ずに完了と出す C も、違います。」C に赤の✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/parts";
import { CaseView, items } from "./lib/quiz-view";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.2, 3.6, 3.6, 3.4]);
  return (
    <Stage>
      <CaseView
        noResult={progress(at(2), 0, 0.4)}
        screen={at(1) > 0.6 ? "費用の上限で中断" : ""}
        frame={progress(at(1), 0, 0.3) * (1 - progress(at(2), 0, 0.2))}
      />
      <Choices
        items={items}
        correct={1}
        answer={progress(at(0), 0, 0.4)}
        rejects={[progress(at(2), 1.0, 0.3), 0, progress(at(3), 1.0, 0.3)]}
      />
    </Stage>
  );
}
