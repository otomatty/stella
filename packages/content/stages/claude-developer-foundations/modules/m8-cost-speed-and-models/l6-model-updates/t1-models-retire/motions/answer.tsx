import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices, Scenario, ScenarioChip } from "./lib/choices";
import { progress, Stage, useBeats } from "./lib/shared";

// 0 C に緑の○、1 C の理由、2 A に✕、3 B に✕
export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Scenario amount={1} />
      <ScenarioChip amount={1} />
      <Choices
        answer={progress(at(0), 0, 0.4)}
        focusC={progress(at(1), 0.2, 0.3) * (1 - progress(at(2), 0, 0.2))}
        reject={[progress(at(2), 0, 0.4), progress(at(3), 0, 0.4), 0]}
      />
    </Stage>
  );
}
