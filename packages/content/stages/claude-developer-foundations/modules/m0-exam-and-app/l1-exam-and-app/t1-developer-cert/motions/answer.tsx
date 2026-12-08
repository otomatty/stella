// 文と動きの対応 (答え)
// 0 「答えは B です。」B に緑の○。
// 1 「アプリを作る人なので、Developer: Foundations です。」B の行に「アプリを作るエンジニア向け」。
// 2 「A は、案件に関わる人全般向けなので、違います。」A に赤の✕と説明。C を薄くしたまま。
// 3 「C は、大きな組織向けの上級なので、違います。」C に赤の✕と説明。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseCard, NAMES, OptionList, Question, ROLES } from "./lib/case";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.0, 3.4, 3.6, 3.6]);
  const roleOf = (i: number, p: number) => (p > 0.3 ? ROLES[i] : NAMES[i]);
  const items = [
    roleOf(0, progress(at(2), 0, 0.3)),
    roleOf(1, progress(at(1), 0, 0.3)),
    roleOf(2, progress(at(3), 0, 0.3)),
  ];
  return (
    <Stage>
      <CaseCard />
      <Question />
      <OptionList
        x={1480}
        y={520}
        w={760}
        rowH={170}
        items={items}
        amounts={[1, 1, 1]}
        right={[0, progress(at(0), 0, 0.3), 0]}
        wrong={[progress(at(2), 0.2, 0.3), 0, progress(at(3), 0.2, 0.3)]}
        dim={[progress(at(2), 0.3, 0.4), 0, progress(at(3), 0.3, 0.4)]}
      />
    </Stage>
  );
}
