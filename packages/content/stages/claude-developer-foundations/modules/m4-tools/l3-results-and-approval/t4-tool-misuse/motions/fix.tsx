// 文と動きの対応 (左にツールの定義、右に呼び出しの札)
// 0 「今回の呼び出しは、定義にない customer_name を付けていました。」呼び出しの札 (customer_name 山田) が出る。
// 1 「これは、項目が違う症状に当たるので、strict を使います。」9 行目。症状の札が出てピンクの枠で囲まれる。
// 2 「strict に true を指定すると、入力が、スキーマに従います。」9 行目が strict: true, に書き換わる。
// 3 「customer_name のような、定義にない項目は、作られません。」呼び出しの札の行が薄くなり、赤い✕が行の右に付く。
// 4 「直したあとは、同じ依頼で、誤用が減ったかを確かめます。」札「同じ依頼で、もう一度」が出る。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { defCode, SymptomCard } from "./lib/def";
import { Chip, colors, Cross, Slip } from "./lib/parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

export default function Fix({ beats }: MotionProps) {
  const at = useBeats(beats, [4.0, 4.0, 3.8, 4.0, 4.0]);
  const time = useSeconds();
  const gone = progress(at(3), 0.3, 0.4);
  return (
    <Stage>
      <CodePane
        lines={defCode}
        x={24}
        y={290}
        width={1000}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[1].start, lines: [8] },
          { at: beats[2].start, lines: [8] },
          { at: beats[3].start, lines: [3, 4, 5, 6, 7] },
          { at: beats[4].start, lines: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
        ]}
        swaps={[{ line: 8, to: "  strict: true,", at: beats[2].start }]}
      />
      <Slip
        x={1480}
        y={170}
        width={640}
        title="Claude の呼び出し"
        titleColor={colors.claude}
        rows={[{ text: "customer_name  山田", color: colors.error, opacity: 1 - 0.7 * gone }]}
        fontSize={28}
        border={colors.claude}
        amount={progress(at(0), 0.2, 0.4)}
      />
      <Cross x={1580} y={202} size={18} amount={gone} />
      <SymptomCard
        x={1480}
        y={420}
        symptom="定義にない項目が付く"
        place="strict"
        amount={progress(at(1), 0.2, 0.4)}
        frame={progress(at(1), 0.5, 0.3) * (1 - progress(at(2), 0, 0.3))}
      />
      <Chip
        x={1480}
        y={720}
        text="同じ依頼で、もう一度"
        color={colors.accent}
        font={30}
        amount={progress(at(4), 0.3, 0.4)}
      />
    </Stage>
  );
}
