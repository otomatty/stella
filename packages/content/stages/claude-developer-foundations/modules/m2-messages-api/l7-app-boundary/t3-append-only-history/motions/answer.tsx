import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseView } from "./lib/case";
import { choices } from "./lib/choices";
import { Choices } from "./lib/quiz-kit";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <CaseView solid={progress(at(1), 0.2, 0.4)} />
      <Choices
        choices={choices}
        answerIndex={2}
        answer={progress(at(0))}
        rejects={[progress(at(3), 0.2, 0.3), progress(at(4), 0.2, 0.3), 0]}
      />
    </Stage>
  );
}
