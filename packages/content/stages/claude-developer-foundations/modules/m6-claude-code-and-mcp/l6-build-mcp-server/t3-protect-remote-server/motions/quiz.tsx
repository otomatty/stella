// 文と動きの対応 (問題)
// 0 「発行元と期限は、2 つのトークンとも検査を通りました。」2 枚のトークンの札と、発行元・期限の緑の ○ が出る (アプリ名の見出しも)。
// 1 「受付アプリのトークンは、在庫サービス用です。」受付アプリの札のあて先をピンクの枠で囲む。
// 2 「窓口アプリのトークンは、注文照会サーバー用です。」窓口アプリの札のあて先をピンクの枠で囲む (前の枠は消す)。
// 3 「あて先の検査で断るのは、どれでしょうか。」上に問いの文、右に A・B・C が順に出る。
//
// 主な矩形 [x, y, 幅, 高さ]: トークン [100,360,440,290]・[600,360,440,290]、選択肢 [1240,270,600,160]〜[1240,680,600,160]。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices, progress, Stage, useBeats } from "./lib/kit";
import { ITEMS, TokenPair } from "./lib/quiz-scene";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3, 3, 3, 3.5]);
  return (
    <Stage>
      <TokenPair
        question={progress(at(3), 0, 0.45)}
        first={progress(at(0), 0, 0.4)}
        second={progress(at(0), 0.3, 0.4)}
        checks={progress(at(0), 0.9, 0.4)}
      />
      <Choices
        items={ITEMS}
        right={2}
        amounts={[0, 1, 2].map((i) => progress(at(3), 0.3 + i * 0.5, 0.4))}
      />
    </Stage>
  );
}
