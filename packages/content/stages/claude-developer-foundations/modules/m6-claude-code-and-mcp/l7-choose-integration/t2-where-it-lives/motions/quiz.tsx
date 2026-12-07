// 文と動きの対応 (左に三つのアプリと在庫システム、右に選択肢)
// 0 「店舗、倉庫、注文サポートの三つのアプリが、同じ在庫システムを使います。」アプリの札 3 枚と在庫システムの札が出る。
// 1 「いまは、各アプリが自前のツールで接続しています。」アプリから在庫システムへ矢印が 3 本。
// 2 「接続の保守を一か所にまとめる構成は、どれでしょうか。」選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices, progress, Stage, useBeats } from "./lib/kit";
import { choices } from "./lib/quiz-data";
import { Left } from "./lib/quiz-left";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Left
        a={[0, 1, 2].map((i) => progress(at(0), i * 0.3, 0.4))}
        system={progress(at(0), 0.9, 0.4)}
        link={progress(at(1), 0, 0.6)}
      />
      <Choices
        items={choices}
        correct={0}
        amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.55, 0.4))}
      />
    </Stage>
  );
}
