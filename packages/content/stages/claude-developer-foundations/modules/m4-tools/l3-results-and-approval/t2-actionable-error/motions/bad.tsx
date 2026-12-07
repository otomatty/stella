// 文と動きの対応 (左にコード、右に呼び出しと結果の札)
// 0 「いまの結果は、content が「検索失敗」だけです。」3 行目を明るくする。結果の札が出る。
// 1 「何が違ったのかは、書かれていません。」呼び出しの札 (order_id 山田) が出る。結果の札の下に赤い札「理由がない」。
// 2 「Claude には、名前を入れたことが、分かりません。」Claude の札が出て、結果の札から矢印。
// 3 「同じ呼び出しを、送り直しても、また失敗します。」Claude から 2 回目の呼び出しの札へ矢印。札の下に赤い✕。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Chip, colors, Cross, Slip } from "./lib/parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = ["{", '  type: "tool_result",', '  content: "検索失敗",', "  is_error: true,", "}"];

export default function Bad({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.2, 3.8, 3.8]);
  const time = useSeconds();
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={330}
        width={1000}
        fontSize={30}
        time={time}
        lit={[{ at: beats[0].start, lines: [2] }]}
        underlines={[{ line: 2, text: "検索失敗", color: colors.error, from: beats[0].start }]}
      />
      <Slip
        x={1450}
        y={150}
        width={460}
        title="Claude の呼び出し"
        titleColor={colors.claude}
        rows={[{ text: "order_id  山田" }]}
        fontSize={28}
        border={colors.claude}
        amount={progress(at(1), 0.2, 0.4)}
      />
      <Slip
        x={1450}
        y={380}
        width={460}
        title="アプリの結果"
        titleColor={colors.app}
        rows={[{ text: "検索失敗", color: colors.error, weight: 600 }]}
        fontSize={28}
        border={colors.error}
        amount={progress(at(0), 0.4, 0.4)}
      />
      <Chip
        x={1450}
        y={560}
        text="理由が書かれていない"
        color={colors.error}
        font={26}
        amount={progress(at(1), 1.2, 0.4)}
      />
      <Chip
        x={1230}
        y={760}
        text="Claude"
        color={colors.claude}
        solid
        font={34}
        amount={progress(at(2), 0.4, 0.4)}
      />
      <Arrow
        from={{ x: 1360, y: 600 }}
        to={{ x: 1260, y: 705 }}
        color={colors.ink}
        draw={progress(at(2), 0.8, 0.5)}
      />
      <Arrow
        from={{ x: 1340, y: 760 }}
        to={{ x: 1500, y: 760 }}
        color={colors.claude}
        draw={progress(at(3), 0.3, 0.5)}
      />
      <Slip
        x={1700}
        y={720}
        width={330}
        title="もう一度"
        titleColor={colors.claude}
        rows={[{ text: "order_id 山田" }]}
        fontSize={24}
        dashed
        border={colors.claude}
        amount={progress(at(3), 0.7, 0.4)}
      />
      <Cross x={1700} y={850} amount={progress(at(3), 1.4, 0.3)} />
    </Stage>
  );
}
