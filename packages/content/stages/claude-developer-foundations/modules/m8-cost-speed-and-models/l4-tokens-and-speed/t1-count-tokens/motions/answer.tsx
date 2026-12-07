import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseView, OPTIONS } from "./lib/case";
import { Choices, progress, Stage, useBeats } from "./lib/kit";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <CaseView focus={progress(at(1), 0.2, 0.3) * (1 - progress(at(2), 0, 0.3))} />
      <Choices
        items={OPTIONS}
        answer={1}
        right={progress(at(0), 0, 0.4)}
        rejects={[progress(at(2), 0, 0.4), 0, progress(at(3), 0, 0.4)]}
      />
    </Stage>
  );
}
