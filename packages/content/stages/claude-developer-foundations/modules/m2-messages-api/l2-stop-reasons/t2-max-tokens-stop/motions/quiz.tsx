import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices, ReasonRecord } from "./lib/choices";
import { PhoneScreen } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <PhoneScreen amount={progress(at(0), 0, 0.5)} />
      <ReasonRecord amount={progress(at(1), 0, 0.45)} />
      <Choices amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.55, 0.4))} />
    </Stage>
  );
}
