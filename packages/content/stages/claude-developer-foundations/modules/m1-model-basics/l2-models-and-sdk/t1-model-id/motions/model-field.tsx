import type { MotionProps } from "../../../../../../../remotion/motions";
import { progress, Request, Stage, useBeats } from "./lib/shared";

export default function ModelField({ beats }: MotionProps) {
  const at = useBeats(beats);
  // 用語の文は beats に入らない。最後の文は index 2。
  return (
    <Stage>
      <Request
        arrival={progress(at(0))}
        reveal={0.35 + 0.65 * progress(at(1))}
        split={progress(at(2))}
      />
    </Stage>
  );
}
