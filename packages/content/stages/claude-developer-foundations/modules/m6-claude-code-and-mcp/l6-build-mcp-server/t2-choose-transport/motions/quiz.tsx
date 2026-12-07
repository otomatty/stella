// 文と動きの対応 (問題)
// 0 「窓口の端末 3 台が、同じ注文照会サーバーを共有します。」左に端末が 3 台。
// 1 「サーバーは、開発端末ではなく、離れた場所で動かします。」サーバーの札と矢印が出る。
// 2 「どのつなぎ方が、合うでしょうか。」上に問いの文、右に A・B・C が順に出る。
//
// 主な矩形 [x, y, 幅, 高さ]: 端末 [120,300,280,90]〜[120,560,280,90]、サーバー [660,440,340,110]、選択肢 [1240,270,600,160]〜[1240,680,600,160]。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices, progress, Stage, useBeats } from "./lib/kit";
import { ITEMS, Scenario } from "./lib/quiz-scene";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3, 3.5, 3.5]);
  return (
    <Stage>
      <Scenario
        terminals={progress(at(0), 0, 0.45)}
        server={progress(at(1), 0, 0.4)}
        arrows={progress(at(1), 0.3, 0.5)}
        question={progress(at(2), 0, 0.45)}
      />
      <Choices
        items={ITEMS}
        right={0}
        amounts={[0, 1, 2].map((i) => progress(at(2), 0.3 + i * 0.5, 0.4))}
      />
    </Stage>
  );
}
