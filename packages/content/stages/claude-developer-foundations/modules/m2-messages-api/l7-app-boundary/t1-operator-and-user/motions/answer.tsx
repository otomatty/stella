import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseView } from "./lib/case";
import { choices } from "./lib/choices";
import { Choices } from "./lib/quiz-kit";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <CaseView put={progress(at(1), 0.2, 0.3)} reply={progress(at(2), 0, 0.5)} />
      <Choices
        choices={choices}
        answer={progress(at(0))}
        rejects={[0, progress(at(3), 0.2, 0.3), progress(at(4), 0.2, 0.3)]}
      />
    </Stage>
  );
}
