import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseCard, Choices } from "./lib/parts";
import { Stage, progress, useBeats } from "./lib/shared";
import { choices, rows } from "./lib/quiz-data";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <CaseCard x={60} y={270} width={1080} title="夜間の CI" rows={rows} amounts={[1, 1, 1]} />
      <Choices
        items={choices}
        correct={1}
        answer={progress(at(0), 0, 0.4)}
        frameAt={1}
        frame={progress(at(1), 0, 0.4)}
        rejects={[progress(at(2), 0.8, 0.3), 0, progress(at(3), 0.8, 0.3)]}
      />
    </Stage>
  );
}
