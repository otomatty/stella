// 文と動きの対応 (問題の請求を左に寄せ、バッチの請求を並べる。選択肢は右)
// 0 「答えは A です。」A に緑の○。
// 1 「入力の 150 ドルは 75 ドル、出力の 90 ドルは 45 ドルです。」バッチの入力・出力の行が順に出る。
// 2 「合わせて、240 ドルが 120 ドルです。」バッチの合計が出て、枠がピンクになる。
// 3 「B は、入力だけを半額にした金額なので、違います。」B に赤の✕。
// 4 「C は、出力だけを半額にした金額なので、違います。」C に赤の✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/quiz-kit";
import { Bill, choices } from "./lib/quiz-parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.0, 5.0, 3.0, 3.6, 3.6]);
  return (
    <Stage>
      <Bill
        arrow={1}
        batch={[
          progress(at(1), 0.2, 0.4) || 0.001,
          progress(at(1), 2.4, 0.4),
          progress(at(2), 0, 0.4),
        ]}
        frame={progress(at(2), 0.3, 0.4)}
      />
      <Choices
        choices={choices}
        correct={0}
        amounts={[1, 1, 1]}
        answer={progress(at(0))}
        rejects={[0, progress(at(3), 1.2, 0.3), progress(at(4), 1.2, 0.3)]}
      />
    </Stage>
  );
}
