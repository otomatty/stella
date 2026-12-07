import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices, Scenario } from "./lib/choices";
import { progress, Stage, useBeats } from "./lib/shared";

// 0 B に緑の○、1 B をピンクの枠で囲む、2 A に✕、3 C に✕
export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Scenario amount={1} />
      <Choices
        answer={progress(at(0), 0, 0.4)}
        focusAnswer={progress(at(1), 0.2, 0.3) * (1 - progress(at(2), 0, 0.2))}
        reject={[progress(at(2), 0, 0.4), 0, progress(at(3), 0, 0.4)]}
      />
    </Stage>
  );
}
