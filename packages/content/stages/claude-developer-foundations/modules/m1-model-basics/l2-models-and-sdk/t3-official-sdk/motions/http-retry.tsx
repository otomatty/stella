import type { MotionProps } from "../../../../../../../remotion/motions";
import { CodeComparison } from "./lib/code-layout";
import { progress, Stage, useBeats } from "./lib/shared";

export default function HttpRetry({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <CodeComparison
        requestHighlight={1}
        headers={0.35}
        sdk={1}
        retry={progress(at(0))}
        decisions={[progress(at(1)), progress(at(1), 1.2), progress(at(2))]}
      />
    </Stage>
  );
}
