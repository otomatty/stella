import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/choices";
import { CaseView } from "./lib/case";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.0, 1.8]);
  return (
    <Stage>
      <g opacity={progress(at(0), 0, 0.4)}>
        <CaseView sheet={progress(at(1), 0.3, 0.4)} />
      </g>
      <Choices amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.5, 0.4))} />
    </Stage>
  );
}
