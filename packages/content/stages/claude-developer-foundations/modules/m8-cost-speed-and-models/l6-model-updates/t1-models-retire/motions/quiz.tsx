import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices, Scenario, ScenarioChip } from "./lib/choices";
import { progress, Stage, useBeats } from "./lib/shared";

// 0 設定の札と ID、1 使っている場所をピンクの枠で囲む、2 選択肢が順に出る
export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Scenario amount={progress(at(0), 0, 0.5)} />
      <ScenarioChip
        amount={progress(at(0), 0.2, 0.4)}
        focus={progress(at(1), 0, 0.3) * (1 - progress(at(2), 0, 0.2))}
      />
      <Choices amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.55, 0.4))} />
    </Stage>
  );
}
