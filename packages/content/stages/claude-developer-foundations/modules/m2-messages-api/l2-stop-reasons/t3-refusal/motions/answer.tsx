import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseView } from "./lib/case";
import { Choices } from "./lib/choices";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.0, 3.2, 3.6, 3.6]);
  const told = progress(at(1), 0.8, 0.4);
  return (
    <Stage>
      <CaseView
        empty={1 - told}
        text={told > 0.5 ? "お答えできません" : ""}
        error={progress(at(2), 0, 0.4)}
        idle={progress(at(2), 0.3, 0.4)}
      />
      <Choices
        answer={progress(at(0))}
        rejectB={progress(at(2), 1.2, 0.3)}
        rejectC={progress(at(3), 1.2, 0.3)}
      />
    </Stage>
  );
}
