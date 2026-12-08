// 文と動きの対応 (問題)
// 0 「利用者の端末は、届いた商品の写真を base64 で送ってきます。」左の状況の札に 1 行目。
// 1 「納品書の PDF は、公開している場所の URL があります。」2 行目。
// 2 「最も適切な組み立ては、どれでしょうか。」A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseCard, Choices, progress, Stage, useBeats } from "./lib/kit";
import { choices, rows } from "./lib/quiz-data";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.4, 2.4]);
  return (
    <Stage>
      <CaseCard title="渡す資料" rows={rows} amount={progress(at(0), 0, 0.5)} />
      <Choices
        items={choices}
        font={26}
        amounts={[0, 1, 2].map((i) => progress(at(2), 0.6 + i * 0.6, 0.4))}
      />
    </Stage>
  );
}
