import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseCard, Choices, Stage, progress, useBeats } from "./lib/kit";
import { caseLines, choices } from "./lib/quiz-data";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.6, 3.6, 1.8]);
  return (
    <Stage>
      <CaseCard lines={caseLines.slice(0, 2)} amount={progress(at(0), 0, 0.4)} />
      <g opacity={progress(at(1), 0, 0.4)}>
        <CaseCard lines={caseLines.slice(2)} y={500} />
      </g>
      <Choices
        choices={choices}
        answerIndex={2}
        amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.5, 0.4))}
      />
    </Stage>
  );
}
