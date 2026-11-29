import type { MotionProps } from "../../../../../../../remotion/motions";
import { SdkFlow } from "./lib/sdk-flow";
import { progress, Stage, useBeats } from "./lib/shared";

export default function EnvVar({ beats }: MotionProps) {
  const at = useBeats(beats);
  // 冒頭の term 中は where-key の終端そのもの。名前を読む通常文が index 0。
  return (
    <Stage>
      <SdkFlow
        environment={progress(at(0))}
        name={progress(at(0), 0.6)}
        read={progress(at(1))}
        filled={progress(at(1), 0.8)}
        clean={progress(at(2))}
      />
    </Stage>
  );
}
