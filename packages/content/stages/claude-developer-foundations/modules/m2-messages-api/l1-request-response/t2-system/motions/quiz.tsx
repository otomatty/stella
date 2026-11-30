import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/choices";
import { QuizCard } from "./lib/quiz-card";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [0.6, 1.7]);
  return (
    <Stage>
      <QuizCard amount={progress(at(0))} />
      <Choices amounts={[0, 1, 2].map((i) => progress(at(1), i * 0.55, 0.4))} />
    </Stage>
  );
}
