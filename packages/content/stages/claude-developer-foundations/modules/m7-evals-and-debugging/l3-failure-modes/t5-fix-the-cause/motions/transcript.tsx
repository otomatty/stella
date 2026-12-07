// 文と動きの対応 (トランスクリプトを 1 行ずつ読む。最後の文の term は部品の beats に入らない)
// 0 「Claude が、在庫を調べる lookup_stock を呼びました。」1 行目 (紫)。
// 1 「アプリは、在庫が 4 冊という結果を返しました。」2 行目 (紫)。
// 2 「その直後に、アプリが説明文を足しています。」3 行目 (青) を囲む。
// 3 「そのあと、Claude は、中身が空のまま終わっています。」4 行目 (灰) を囲み、「空」の札。
// 4 (term) 「入力と応答を順に追える記録を、トランスクリプトと呼びます。」
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Pill, progress, Record, Stage, useBeats } from "./lib/kit";

export default function Transcript({ beats }: MotionProps) {
  const at = useBeats(beats);
  const f2 = progress(at(2), 0.2, 0.3) * (1 - progress(at(3), 0, 0.3));
  return (
    <Stage>
      <Record
        x={200}
        y={230}
        w={1520}
        title="トランスクリプト"
        font={38}
        rows={[
          {
            text: "assistant: tool_use lookup_stock",
            color: colors.violet,
            amount: progress(at(0), 0, 0.4),
          },
          {
            text: 'user: tool_result "在庫 4 冊"',
            color: colors.violet,
            amount: progress(at(1), 0, 0.4),
          },
          {
            text: 'user: text "照会結果です"',
            color: colors.blue,
            amount: progress(at(2), 0, 0.4),
            focus: f2,
          },
          {
            text: "assistant: end_turn, content: []",
            color: colors.ink,
            amount: progress(at(3), 0, 0.4),
            focus: progress(at(3), 0.2, 0.3),
          },
        ]}
      />
      <Pill
        x={1480}
        y={740}
        text="アプリが足した説明文"
        fill={colors.blue}
        font={34}
        amount={progress(at(2), 0.3, 0.4)}
      />
      <Pill
        x={1480}
        y={850}
        text="本文は空"
        fill={colors.gray}
        color={colors.ink}
        font={34}
        amount={progress(at(3), 0.3, 0.4)}
      />
    </Stage>
  );
}
