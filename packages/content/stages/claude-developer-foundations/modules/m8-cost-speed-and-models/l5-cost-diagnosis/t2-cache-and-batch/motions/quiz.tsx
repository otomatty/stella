import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/choices";
import { RunsCard } from "./lib/runs";
import { progress, Stage, useBeats } from "./lib/shared";
import { RUNS } from "./lib/parts";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <RunsCard
        title="前の夜のバッチ"
        x={150}
        runs={RUNS}
        amount={progress(at(0), 0, 0.5)}
        rows={[0, 1, 2].map((i) => progress(at(1), i * 0.3, 0.4))}
        note="同じ手引き・同じ cache_control"
      />
      <Choices amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.55, 0.4))} />
    </Stage>
  );
}
