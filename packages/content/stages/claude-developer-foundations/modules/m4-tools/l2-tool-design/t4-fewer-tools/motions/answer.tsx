import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseCard, Choices, Stage, progress, useBeats } from "./lib/kit";
import { caseLines, choices } from "./lib/quiz-data";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.0, 3.6, 3.6, 3.6]);
  return (
    <Stage>
      <CaseCard lines={caseLines.slice(0, 2)} />
      <CaseCard lines={caseLines.slice(2)} y={500} />
      <Choices
        choices={choices}
        answerIndex={2}
        answer={progress(at(0))}
        reject={[progress(at(2), 1.8, 0.3), progress(at(3), 1.8, 0.3), 0]}
      />
    </Stage>
  );
}
