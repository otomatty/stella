import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/choices";
import { RUNS } from "./lib/parts";
import { RunsCard } from "./lib/runs";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <RunsCard
        title="前の夜のバッチ"
        x={150}
        runs={RUNS}
        focus={progress(at(1), 0, 0.4)}
        focusFrom={0}
        note="同じ手引き・同じ cache_control"
      />
      <Choices
        answer={progress(at(0), 0, 0.4)}
        reject={[progress(at(2), 0, 0.4), 0, progress(at(3), 0, 0.4)]}
      />
    </Stage>
  );
}
