import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseView } from "./lib/case";
import { choices } from "./lib/choices-data";
import { Choices } from "./lib/parts";
import { Stage, progress, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.8, 4.6, 2.0]);
  return (
    <Stage>
      <CaseView
        amounts={[progress(at(0), 0, 0.4), progress(at(0), 0.8, 0.4), progress(at(1), 0.6, 0.4)]}
      />
      <Choices choices={choices} amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.5, 0.4))} />
    </Stage>
  );
}
