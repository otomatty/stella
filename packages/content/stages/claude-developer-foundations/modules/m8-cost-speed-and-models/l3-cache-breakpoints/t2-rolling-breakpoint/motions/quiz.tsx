import type { MotionProps } from "../../../../../../../remotion/motions";
import { CHOICES } from "./lib/choices";
import { Choices, progress, Stage, useBeats } from "./lib/kit";
import { Row, RowFlag, type RowSpec } from "./lib/row";

const QUIZ_ROW: RowSpec = { x0: 100, y: 500, pitch: 52, cell: 46, old: 15, numbers: true };

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats);
  const count = 15 * progress(at(0), 0, 0.7) + 5 * progress(at(1), 0, 0.5);
  return (
    <Stage>
      <Row row={QUIZ_ROW} count={count} />
      <RowFlag row={QUIZ_ROW} at={14} amount={progress(at(0), 0.4, 0.4)} text="前回の区切り" />
      <Choices
        items={CHOICES}
        answerIndex={1}
        amounts={[0, 1, 2].map((i) => progress(at(4), i * 0.55, 0.4))}
      />
    </Stage>
  );
}
