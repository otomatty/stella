import type { MotionProps } from "../../../../../../../remotion/motions";
import { AliasLayout } from "./lib/alias-layout";
import { progress, useBeats } from "./lib/shared";

export default function Alias({ beats }: MotionProps) {
  const at = useBeats(beats);
  return <AliasLayout alias={progress(at(1))} points={progress(at(2))} />;
}
