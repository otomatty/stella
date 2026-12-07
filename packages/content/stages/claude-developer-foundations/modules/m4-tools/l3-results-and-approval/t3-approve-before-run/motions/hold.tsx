// 文と動きの対応 (左にコード、右に呼び出しと承認画面の図)
// 0 「アプリは、tool_use を受け取っても、まだ実行しません。」2 行目を明るくする。tool_use の札が出る。下に、まだ呼ばない点線の札。
// 1 「ここで、対象と取り消し料を、画面に出します。」3 行目。札から承認画面の札へ矢印。
// (用語「実行前の承認」の文は共通処理が重ねて出す。以降の番号は beats の添字)
// 2 「利用者が承認するまで、取り消しの処理は呼びません。」3 行目。承認画面の札の「承認待ち」がピンクになる。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Chip, colors, Slip } from "./lib/parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "for (const block of response.content) {",
  '  if (block.type !== "tool_use") continue;',
  "  const ok = await askPerson(block.input);",
];

export default function Hold({ beats }: MotionProps) {
  const at = useBeats(beats, [3.8, 3.6, 3.6]);
  const time = useSeconds();
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={380}
        width={1000}
        fontSize={30}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [2] },
        ]}
        underlines={[{ line: 2, text: "askPerson", color: colors.app, from: beats[1].start }]}
      />
      <Chip
        x={1450}
        y={150}
        text="tool_use  cancel_order"
        color={colors.accent}
        font={28}
        amount={progress(at(0), 0.3, 0.4)}
      />
      <Arrow
        from={{ x: 1450, y: 195 }}
        to={{ x: 1450, y: 285 }}
        color={colors.ink}
        draw={progress(at(1), 0.4, 0.5)}
      />
      <Slip
        x={1450}
        y={330}
        width={600}
        title="承認画面"
        titleColor={colors.app}
        rows={[
          { text: "注文  A-1042" },
          { text: "取り消し料  500 円" },
          {
            text: "承認待ち",
            color: at(2) > 0.1 ? colors.accent : colors.ink,
            weight: at(2) > 0.1 ? 700 : 400,
          },
        ]}
        fontSize={30}
        border={colors.app}
        amount={progress(at(1), 0.6, 0.5)}
        frame={progress(at(2), 0.1, 0.3)}
      />
      <Slip
        x={1450}
        y={640}
        width={600}
        title="まだ呼ばない"
        titleColor={colors.gray}
        rows={[{ text: "cancelOrder", color: "#9A9AA5" }]}
        fontSize={30}
        dashed
        border={colors.gray}
        amount={progress(at(0), 0.8, 0.5)}
      />
    </Stage>
  );
}
