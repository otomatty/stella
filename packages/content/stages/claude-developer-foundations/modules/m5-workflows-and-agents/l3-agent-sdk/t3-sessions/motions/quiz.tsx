// 文と動きの対応 (左にフォルダーとセッション、右に選択肢)
// 0 「注文 O-42 の調査が、error_max_turns で止まりました。」枠と s42 の行が出る。
// 1 「そのあと、同じフォルダーで、O-81 の調査が終わりました。」s81 の行 (最新) が出る。
// 2 「O-42 の続きを確実に再開するのは、どれでしょうか。」選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseView } from "./lib/case";
import { Choices } from "./lib/choices";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.6, 3.8, 3.4]);
  return (
    <Stage>
      <CaseView
        folder={progress(at(0), 0, 0.4)}
        first={progress(at(0), 0.4, 0.4)}
        second={progress(at(1), 0, 0.4)}
      />
      <Choices amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.5, 0.4))} />
    </Stage>
  );
}
