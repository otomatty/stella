import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/choices";
import { MonthCard } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <MonthCard amount={1} focusOutput={progress(at(1), 0, 0.4)} />
      <Choices
        answer={progress(at(0), 0, 0.4)}
        reject={[progress(at(2), 0, 0.4), 0, progress(at(3), 0, 0.4)]}
      />
    </Stage>
  );
}
