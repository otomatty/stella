import type { MotionProps } from "../../../../../../../remotion/motions";
import { CodeComparison } from "./lib/code-layout";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Headers({ beats }: MotionProps) {
  const at = useBeats(beats);
  const sdk = progress(at(1));
  // たたんだ絵から始め、下の行を押し下げてから囲みと札を出す。
  return (
    <Stage>
      <CodeComparison
        requestHighlight={1}
        headerExpansion={progress(at(0))}
        headers={progress(at(0), 0.6) * (1 - sdk * 0.65)}
        sdk={sdk}
      />
    </Stage>
  );
}
