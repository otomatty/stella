// 文と動きの対応 (問題の場面を引き継ぐ)
// 0 「答えは A です。」A に緑の ○。
// 1 「いつも同じ基準は、Skill に書きます。」基準の札をピンクの枠で囲む。
// 2 「変わる在庫数は、MCP のツールで取ります。」枠が在庫数の札へ移る。
// 3 「B は、在庫数の写しが古くなるので違います。」B に赤の ✕。
// 4 「C は、手順と接続が逆なので違います。」C に赤の ✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, Choices, colors, Focus, progress, Stage, useBeats } from "./lib/kit";
import { choices } from "./lib/quiz-data";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats);
  const first = progress(at(1), 0, 0.3) * (1 - progress(at(2), 0, 0.2));
  const second = progress(at(2), 0, 0.3);
  return (
    <Stage>
      <Card
        x={600}
        y={400}
        w={800}
        h={200}
        lines={["返品を受け付ける基準", "いつも同じ"]}
        stroke={colors.skill}
      />
      <Card
        x={600}
        y={680}
        w={800}
        h={200}
        lines={["倉庫システムの在庫数", "毎日変わる"]}
        stroke={colors.mcp}
      />
      <Focus x={600} y={400} w={800} h={200} amount={first} />
      <Focus x={600} y={680} w={800} h={200} amount={second} />
      <Choices
        items={choices}
        correct={0}
        answer={progress(at(0), 0, 0.4)}
        rejects={[0, progress(at(3), 0.3, 0.4), progress(at(4), 0.3, 0.4)]}
      />
    </Stage>
  );
}
