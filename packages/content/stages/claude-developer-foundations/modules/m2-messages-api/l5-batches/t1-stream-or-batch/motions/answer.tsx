// 文と動きの対応 (問題の場面を引き継ぐ)
// 0 「答えは B です。」B に緑の○。
// 1 「待つ人がおらず、まとめて処理する仕事なので、バッチに向きます。」依頼の枠がピンクになる。
// 2 「A は、画面で待つ人がいないので、ストリーミングにする理由がありません。」A に赤の✕。
// 3 「C は、バッチの中に stream: true を書けないので、違います。」C に赤の✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/quiz-kit";
import { Request, choices } from "./lib/quiz-parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.0, 3.4, 3.6, 3.6]);
  return (
    <Stage>
      <Request lines={[1, 1]} frame={progress(at(1), 0.2, 0.4)} />
      <Choices
        choices={choices}
        correct={1}
        amounts={[1, 1, 1]}
        answer={progress(at(0))}
        rejects={[progress(at(2), 1.0, 0.3), 0, progress(at(3), 1.2, 0.3)]}
      />
    </Stage>
  );
}
