import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseView } from "./lib/case";
import { choices } from "./lib/choices-data";
import { Choices } from "./lib/parts";
import { Stage, progress, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.0, 4.4, 4.6, 4.2]);
  return (
    <Stage>
      <CaseView />
      <Choices
        choices={choices}
        answer={progress(at(0))}
        rejects={[0, progress(at(2), 1.8, 0.3), progress(at(3), 1.8, 0.3)]}
      />
    </Stage>
  );
}
