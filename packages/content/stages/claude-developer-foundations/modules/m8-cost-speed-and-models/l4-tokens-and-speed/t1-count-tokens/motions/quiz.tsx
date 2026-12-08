import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseView, OPTIONS } from "./lib/case";
import { Choices, progress, Stage, useBeats } from "./lib/kit";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <CaseView
        amounts={[
          progress(at(0), 0, 0.4),
          progress(at(0), 0.3, 0.4),
          progress(at(1), 0, 0.4),
          progress(at(2), 0, 0.4),
        ]}
      />
      <Choices
        items={OPTIONS}
        amounts={[0, 1, 2].map((i) => progress(at(2), 0.3 + i * 0.5, 0.4))}
      />
    </Stage>
  );
}
