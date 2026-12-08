// 文と動きの対応 (問題の場面を引き継ぐ)
// 0 「答えは A です。」A に緑の○。
// 1 「stop_reason の値ごとに分ければ、切れた応答を見分けられます。」コードの 2 行目 showAnswer(response); をピンクの枠で囲む。
// 2 「成功した応答でも、途中で切れていることがあるので、B は違います。」B に赤の✕。
// 3 「待っても、止まった理由は変わらないので、C は違います。」C に赤の✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices, Problem } from "./lib/quiz-parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [0.8, 2.2, 2.2, 2.2]);
  return (
    <Stage>
      <Problem
        time={time}
        lit={[{ at: beats[1].start, lines: [1] }]}
        fix={progress(at(1), 0.3, 0.4)}
      />
      <Choices
        answer={progress(at(0), 0, 0.4)}
        rejectB={progress(at(2), 0.3, 0.4)}
        rejectC={progress(at(3), 0.3, 0.4)}
      />
    </Stage>
  );
}
