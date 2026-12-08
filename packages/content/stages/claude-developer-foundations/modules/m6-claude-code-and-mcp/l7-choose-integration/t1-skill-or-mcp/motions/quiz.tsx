// 文と動きの対応 (左に二つの札、右に選択肢)
// 0 「返品の交換に応じるか決めるには、受け付けの基準が要ります。」札「受け付けの基準」が出る。
// 1 「あわせて、倉庫システムの最新の在庫数も要ります。」札「在庫数」が出る。
// 2 「最も適切な足し方は、どれでしょうか。」選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, Choices, colors, progress, Stage, useBeats } from "./lib/kit";
import { choices } from "./lib/quiz-data";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Card
        x={600}
        y={400}
        w={800}
        h={200}
        lines={["返品を受け付ける基準", "いつも同じ"]}
        stroke={colors.skill}
        amount={progress(at(0), 0, 0.45)}
      />
      <Card
        x={600}
        y={680}
        w={800}
        h={200}
        lines={["倉庫システムの在庫数", "毎日変わる"]}
        stroke={colors.mcp}
        amount={progress(at(1), 0, 0.45)}
      />
      <Choices
        items={choices}
        correct={0}
        amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.55, 0.4))}
      />
    </Stage>
  );
}
