import type { MotionProps } from "../../../../../../../remotion/motions";
import { CHOICES } from "./lib/choices";
import { Choices, progress, Stage, useBeats } from "./lib/kit";
import { Bracket, Flag, Stack } from "./lib/stack";

const X0 = 620;

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats);
  const right = progress(at(0), 0, 0.4);
  return (
    <Stage>
      <Stack x0={X0} amounts={[1, 1, 1, 1]} changed={1} />
      <Flag x0={X0} at={3} amount={1 - right} />
      <Flag x0={X0} at={1} amount={right} />
      <Flag x0={X0} at={2} amount={right} />
      <Bracket x0={X0} from={0} to={1} kind="read" amount={progress(at(1), 0, 0.4)} />
      <Bracket x0={X0} from={2} to={2} kind="write" amount={progress(at(1), 0.3, 0.4)} />
      <Choices
        items={CHOICES}
        answerIndex={2}
        answer={right}
        reject={[progress(at(2), 0, 0.4), progress(at(3), 0, 0.4), 0]}
      />
    </Stage>
  );
}
