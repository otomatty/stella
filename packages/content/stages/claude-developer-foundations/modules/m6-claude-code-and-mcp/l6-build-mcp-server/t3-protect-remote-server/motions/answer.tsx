// 文と動きの対応 (答え。問題と同じ絵を引き継ぐ)
// 0 「答えは C です。」C に緑の ○。
// 1 「受付アプリのトークンは、あて先が違うので断ります。」受付アプリの札のあて先をピンクの枠で囲む。
// 2 「A は、あて先が合っているトークンを断っています。」A に赤の ✕。
// 3 「B は、窓口アプリのトークンまで断っています。」B に赤の ✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices, progress, Stage, useBeats } from "./lib/kit";
import { ITEMS, TokenPair } from "./lib/quiz-scene";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <TokenPair
        question={1}
        first={1}
        second={1}
        checks={1}
        focus={progress(at(1), 0, 0.3) * (1 - progress(at(2), 0, 0.3))}
      />
      <Choices
        items={ITEMS}
        right={2}
        answer={progress(at(0), 0, 0.4)}
        rejects={[progress(at(2), 0, 0.4), progress(at(3), 0, 0.4), 0]}
      />
    </Stage>
  );
}
