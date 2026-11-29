import type { MotionProps } from "../../../../../../../remotion/motions";
import { AliasLayout } from "./lib/alias-layout";
import { progress, useBeats } from "./lib/shared";

export default function Guarantee({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <AliasLayout pinned={progress(at(0))} mayMove={progress(at(1))} dateless={progress(at(2))} />
  );
}
