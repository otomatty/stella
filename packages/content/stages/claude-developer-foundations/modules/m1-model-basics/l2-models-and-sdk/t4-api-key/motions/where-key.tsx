import type { MotionProps } from "../../../../../../../remotion/motions";
import { SdkFlow } from "./lib/sdk-flow";
import { progress, Stage, useBeats } from "./lib/shared";

export default function WhereKey({ beats }: MotionProps) {
  const at = useBeats(beats);
  // term の文は beats に含まれない。用語中は直前の完成した絵を保つ。
  return (
    <Stage>
      <SdkFlow sent={progress(at(1))} keyFocus={progress(at(2))} question={progress(at(3))} />
    </Stage>
  );
}
