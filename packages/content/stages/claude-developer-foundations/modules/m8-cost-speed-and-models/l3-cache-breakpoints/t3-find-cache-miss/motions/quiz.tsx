import type { MotionProps } from "../../../../../../../remotion/motions";
import { CHOICES } from "./lib/choices";
import { Choices, progress, Stage, useBeats } from "./lib/kit";
import { Record } from "./lib/record";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Record
        rows={[progress(at(1), 0, 0.4), progress(at(2), 0, 0.4), progress(at(0), 0, 0.5)]}
        focus={progress(at(3), 0, 0.4)}
      />
      <Choices
        items={CHOICES}
        answerIndex={0}
        amounts={[0, 1, 2].map((i) => progress(at(4), i * 0.55, 0.4))}
      />
    </Stage>
  );
}
