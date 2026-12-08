// 文と動きの対応 (答え。問題と同じ絵を引き継ぐ)
// 0 「答えは A です。」A に緑の ○。
// 1 「離れた場所のサーバーを、複数のアプリで使うので、HTTP でつなぎます。」サーバーの札をピンクの枠で囲む。
// 2 「B は、サーバーが端末ごとに別々になるので、共有になりません。」B に赤の ✕。
// 3 「C は、stdio のサーバーを起動するのが、つなぐアプリ自身なので合いません。」C に赤の ✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices, progress, Stage, useBeats } from "./lib/kit";
import { ITEMS, Scenario } from "./lib/quiz-scene";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Scenario
        terminals={1}
        server={1}
        arrows={1}
        question={1}
        focus={progress(at(1), 0, 0.3) * (1 - progress(at(2), 0, 0.3))}
      />
      <Choices
        items={ITEMS}
        right={0}
        answer={progress(at(0), 0, 0.4)}
        rejects={[0, progress(at(2), 0, 0.4), progress(at(3), 0, 0.4)]}
      />
    </Stage>
  );
}
