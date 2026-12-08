import type { MotionProps } from "../../../../../../../remotion/motions";
import { CHOICES } from "./lib/choices";
import { Choices, progress, Stage, useBeats } from "./lib/kit";
import { Record } from "./lib/record";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats);
  const right = progress(at(0), 0, 0.4);
  return (
    <Stage>
      <Record moved={progress(at(1), 0, 0.8)} focus={progress(at(1), 0.8, 0.3)} />
      <Choices
        items={CHOICES}
        answerIndex={0}
        answer={right}
        reject={[0, progress(at(2), 0, 0.4), progress(at(3), 0, 0.4)]}
      />
    </Stage>
  );
}
