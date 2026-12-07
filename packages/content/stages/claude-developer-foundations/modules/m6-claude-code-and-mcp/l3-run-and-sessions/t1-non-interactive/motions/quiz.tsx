import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseCard, Choices } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";
import { choices, rows } from "./lib/quiz-data";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <CaseCard
        x={60}
        y={270}
        width={1080}
        title="夜間の CI"
        rows={rows}
        amounts={[progress(at(0), 0.2, 0.4), progress(at(1), 0, 0.4), progress(at(2), 0, 0.4)]}
      />
      <Choices
        items={choices}
        correct={1}
        amounts={[0, 1, 2].map((i) => progress(at(3), i * 0.5, 0.4))}
        answer={0}
      />
    </Stage>
  );
}
