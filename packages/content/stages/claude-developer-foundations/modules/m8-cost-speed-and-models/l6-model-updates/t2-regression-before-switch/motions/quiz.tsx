import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices, Scenario, ScenarioFocus } from "./lib/choices";
import { progress, Stage, useBeats } from "./lib/shared";

// 0 単価の札、1 同じ注文の入力 (2,100 と 2,480) をピンクの枠で囲む、2 選択肢が順に出る
export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Scenario amount={progress(at(0), 0, 0.5)} />
      <ScenarioFocus amount={progress(at(1), 0, 0.3) * (1 - progress(at(2), 0, 0.2))} />
      <Choices amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.55, 0.4))} />
    </Stage>
  );
}
