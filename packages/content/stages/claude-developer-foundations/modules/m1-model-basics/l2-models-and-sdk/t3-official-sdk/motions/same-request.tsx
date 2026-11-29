import type { MotionProps } from "../../../../../../../remotion/motions";
import { CodeComparison } from "./lib/code-layout";
import { progress, Stage, useBeats } from "./lib/shared";

export default function SameRequest({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <CodeComparison requestHighlight={progress(at(1))} headerExpansion={0} />
    </Stage>
  );
}
