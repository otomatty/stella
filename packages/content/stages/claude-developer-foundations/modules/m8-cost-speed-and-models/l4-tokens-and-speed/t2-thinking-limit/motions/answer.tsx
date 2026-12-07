import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseView, OPTIONS } from "./lib/case";
import { Choices, progress, Stage, useBeats } from "./lib/kit";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <CaseView />
      <Choices
        items={OPTIONS}
        answer={1}
        right={progress(at(0), 0, 0.4)}
        rejects={[progress(at(2), 0, 0.4), 0, progress(at(3), 0, 0.4)]}
      />
    </Stage>
  );
}
