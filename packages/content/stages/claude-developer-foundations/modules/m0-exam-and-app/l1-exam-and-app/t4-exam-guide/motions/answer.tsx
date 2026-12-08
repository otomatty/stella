// 文と動きの対応 (答え)
// 0 「答えは B です。」B に緑の○。
// 1 「リクエストの形は、API の仕様なので、Platform のドキュメントです。」B を強調。
// 2 「A の試験ガイドは、範囲と配点を確かめる資料です。」A に赤の✕。
// 3 「C は、Agent SDK の仕様を確かめる資料です。」C に赤の✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseCard, OPTIONS, Question } from "./lib/case";
import { OptionList } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.0, 4.6, 3.8, 3.4]);
  return (
    <Stage>
      <CaseCard />
      <Question />
      <OptionList
        x={1480}
        y={520}
        w={780}
        rowH={170}
        size={32}
        items={OPTIONS}
        amounts={[1, 1, 1]}
        right={[0, progress(at(0), 0, 0.3), 0]}
        wrong={[progress(at(2), 0.2, 0.3), 0, progress(at(3), 0.2, 0.3)]}
        dim={[progress(at(2), 0.3, 0.4), 0, progress(at(3), 0.3, 0.4)]}
      />
    </Stage>
  );
}
