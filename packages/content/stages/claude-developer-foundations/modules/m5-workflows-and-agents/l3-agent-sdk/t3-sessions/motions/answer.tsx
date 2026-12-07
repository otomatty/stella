// 文と動きの対応 (左にフォルダーとセッション、右に選択肢)
// 0 「答えは A です。」A に緑の○。
// 1 「resume の ID が、O-42 のセッションを指します。」s42 の行をピンクの枠で囲む。
// 2 「B は、最新の O-81 の調査を続けてしまうので違います。」s81 の行をピンクの枠で囲み、B に ✕。
// 3 「C は、前の会話を持たずに始まるので違います。」C に ✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseView } from "./lib/case";
import { Choices } from "./lib/choices";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.2, 3.4, 4.0, 3.2]);
  const s42 = progress(at(1), 0, 0.3) * (1 - progress(at(2), 0, 0.2));
  return (
    <Stage>
      <CaseView frame={s42} frame2={progress(at(2), 0, 0.3) * (1 - progress(at(3), 0, 0.2))} />
      <Choices
        answer={progress(at(0))}
        rejectB={progress(at(2), 1.2, 0.3)}
        rejectC={progress(at(3), 1.2, 0.3)}
      />
    </Stage>
  );
}
