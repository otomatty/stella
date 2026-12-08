// 文と動きの対応 (答え)
// 0 「答えは B です。」B に緑の○。
// 1 「起動時の --model は、環境変数と設定より優先されます。」B の札をピンクの枠で囲む。
// 2 「A は、別名が指すバージョンが変わることがあるので違います。」A に赤の✕。
// 3 「C は、優先される環境変数の ID が使われるので違います。」C に赤の✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/choices";
import { FactCards, Ring } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1, 2.6, 2.4, 2.4]);
  return (
    <Stage>
      <FactCards />
      <Choices
        answer={progress(at(0), 0, 0.4)}
        marks={[progress(at(2), 0, 0.4), 0, progress(at(3), 0, 0.4)]}
      />
      <Ring
        x={1240}
        y={455}
        width={600}
        height={160}
        radius={22}
        amount={progress(at(1), 0, 0.4) * (1 - progress(at(2), 0, 0.3))}
      />
    </Stage>
  );
}
