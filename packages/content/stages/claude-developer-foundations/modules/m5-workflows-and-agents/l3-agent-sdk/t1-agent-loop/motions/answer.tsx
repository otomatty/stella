// 文と動きの対応 (左に ResultMessage と画面、右に選択肢)
// 0 「答えは A です。」A に緑の○。
// 1 「subtype が success のときだけ、result を読めます。」札の subtype の行をピンクの枠で囲み、画面に「調査は途中で止まりました」が出る。
// 2 「B は、止まった理由を見ずに、呼び直しているので違います。」B に ✕。
// 3 「C は、ツールの実行を回すのは SDK のループなので違います。」C に ✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseView } from "./lib/case";
import { Choices } from "./lib/choices";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.2, 3.6, 3.6, 4.0]);
  const told = progress(at(1), 0.8, 0.4);
  return (
    <Stage>
      <CaseView
        frame={progress(at(1), 0, 0.3)}
        empty={1 - told}
        text={told > 0.5 ? "調査は途中で止まりました" : ""}
      />
      <Choices
        answer={progress(at(0))}
        rejectB={progress(at(2), 1.2, 0.3)}
        rejectC={progress(at(3), 1.2, 0.3)}
      />
    </Stage>
  );
}
