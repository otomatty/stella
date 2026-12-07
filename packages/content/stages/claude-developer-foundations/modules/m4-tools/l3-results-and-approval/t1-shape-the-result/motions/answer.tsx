// 文と動きの対応 (問題の場面を引き継ぐ)
// 0 「答えは A です。」A に緑の○。
// 1 正解の理由。1 枚目 の札をピンクの枠で囲む。
// 2 B の説明。B に赤の✕。
// 3 C の説明。C に赤の✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseView, choiceItems } from "./lib/case";
import { Choices } from "./lib/choices";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.0, 3.6, 3.2, 3.8]);
  return (
    <Stage>
      <CaseView frame={progress(at(1), 0.3, 0.4)} />
      <Choices
        items={choiceItems}
        answer={progress(at(0), 0, 0.4)}
        rejectB={progress(at(2), 1.0, 0.3)}
        rejectC={progress(at(3), 1.0, 0.3)}
      />
    </Stage>
  );
}
