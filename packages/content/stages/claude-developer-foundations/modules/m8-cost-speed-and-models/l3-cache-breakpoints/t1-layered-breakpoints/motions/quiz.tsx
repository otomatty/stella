import type { MotionProps } from "../../../../../../../remotion/motions";
import { CHOICES } from "./lib/choices";
import { Choices, progress, Stage, useBeats } from "./lib/kit";
import { Bracket, Flag, Stack } from "./lib/stack";

const X0 = 620;

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats);
  const shown = progress(at(0), 0, 0.5);
  return (
    <Stage>
      <Stack x0={X0} amounts={[shown, shown, shown, shown]} changed={progress(at(1), 0, 0.4)} />
      <Flag x0={X0} at={3} amount={progress(at(2), 0, 0.4)} />
      <Bracket x0={X0} from={0} to={1} kind="read" amount={progress(at(3), 0, 0.4)} />
      <Choices
        items={CHOICES}
        answerIndex={2}
        amounts={[0, 1, 2].map((i) => progress(at(4), i * 0.55, 0.4))}
      />
    </Stage>
  );
}
