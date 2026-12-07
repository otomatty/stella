import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseView } from "./lib/case";
import { Choices } from "./lib/quiz-kit";
import { choices } from "./lib/choices";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <CaseView />
      <Choices
        choices={choices}
        answerIndex={1}
        amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.5, 0.4))}
      />
    </Stage>
  );
}
