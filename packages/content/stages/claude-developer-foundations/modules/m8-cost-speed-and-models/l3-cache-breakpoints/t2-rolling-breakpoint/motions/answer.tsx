import type { MotionProps } from "../../../../../../../remotion/motions";
import { CHOICES } from "./lib/choices";
import { Choices, progress, Stage, useBeats } from "./lib/kit";
import { Row, RowBracket, RowFlag, type RowSpec } from "./lib/row";

const ROW: RowSpec = { x0: 100, y: 500, pitch: 52, cell: 46, old: 15, numbers: true };

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats);
  const right = progress(at(0), 0, 0.4);
  return (
    <Stage>
      <Row row={ROW} count={20} />
      <RowFlag row={ROW} at={14} amount={1 - right} text="前回の区切り" />
      <RowFlag row={ROW} at={19} amount={right} text="区切り" />
      <RowBracket row={ROW} from={0} to={14} kind="read" amount={progress(at(1), 0, 0.4)} />
      <RowBracket row={ROW} from={15} to={19} kind="write" amount={progress(at(1), 0.3, 0.4)} />
      <Choices
        items={CHOICES}
        answerIndex={1}
        answer={right}
        reject={[progress(at(2), 0, 0.4), 0, progress(at(3), 0, 0.4)]}
      />
    </Stage>
  );
}
