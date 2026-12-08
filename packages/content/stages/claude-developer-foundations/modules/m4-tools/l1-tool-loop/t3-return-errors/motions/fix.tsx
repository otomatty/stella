// 文と動きの対応 (左にコード、右に流れの図)
// 0 「例外は、アプリの中で受け止めます。」5・7 行目を明るくする。関数の箱の失敗を札「受け止める」で受ける。
// 1 「失敗しても、tool_result は作ります。」1〜4 行目。tool_result の札が実線で出る。
// 2 「content には、何が起きたかを書きます。」8 行目。札に content の行。
// 3 「失敗した結果には、印を付けます。」9 行目にピンクの下線。札に is_error: true の行。
// (用語「is_error」の文は共通処理が重ねて出す。札のピンクの行を保つ。以降の番号は beats の添字)
// 4 「Claude は、失敗した結果を受け取ります。」札から Claude の札へ矢印。
// 5 「Claude は、この結果を読んで、次の答えを作ります。」Claude から利用者の画面へ矢印。画面に案内が出る。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { FnBox, ScreenBox } from "./lib/chain";
import { Arrow, Chip, colors, Slip } from "./lib/parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

const after = [
  "const result = {",
  '  type: "tool_result",',
  "  tool_use_id: block.id,",
  "};",
  "try {",
  "  result.content = await getOrderStatus(block.input);",
  "} catch (error) {",
  '  result.content = "注文が見つかりません";',
  "  result.is_error = true;",
  "}",
];

export default function Fix({ beats }: MotionProps) {
  const at = useBeats(beats, [3.0, 3.0, 3.4, 3.0, 3.0, 3.6]);
  const time = useSeconds();
  return (
    <Stage>
      <CodePane
        lines={after}
        x={24}
        y={290}
        width={1000}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [4, 6] },
          { at: beats[1].start, lines: [0, 1, 2, 3] },
          { at: beats[2].start, lines: [7] },
          { at: beats[3].start, lines: [8] },
          { at: beats[4].start, lines: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
          { at: beats[5].start, lines: [7] },
        ]}
        underlines={[{ line: 8, text: "is_error", color: colors.accent, from: beats[3].start }]}
      />
      <FnBox x={1460} y={170} fail={1} />
      <Chip
        x={1830}
        y={170}
        text="受け止める"
        color={colors.app}
        solid
        font={26}
        amount={progress(at(0), 0.3, 0.4)}
      />
      <Slip
        x={1460}
        y={390}
        width={640}
        title="tool_result"
        rows={[
          { text: "content  注文が見つかりません", opacity: progress(at(2), 0.2, 0.4) },
          { text: "is_error  true", color: colors.accent, opacity: progress(at(3), 0.2, 0.4) },
        ]}
        fontSize={30}
        border={colors.app}
        amount={progress(at(1), 0.2, 0.4)}
      />
      <Arrow
        from={{ x: 1460, y: 220 }}
        to={{ x: 1460, y: 322 }}
        color={colors.ink}
        draw={progress(at(0), 0.8, 0.4)}
      />
      <Chip
        x={1280}
        y={680}
        text="Claude"
        color={colors.claude}
        solid
        font={36}
        amount={progress(at(4), 0.4, 0.4)}
      />
      <Arrow
        from={{ x: 1380, y: 560 }}
        to={{ x: 1300, y: 625 }}
        color={colors.ink}
        draw={progress(at(4), 0.6, 0.5)}
      />
      <Arrow
        from={{ x: 1390, y: 700 }}
        to={{ x: 1590, y: 700 }}
        color={colors.claude}
        draw={progress(at(5), 0.4, 0.5)}
      />
      <ScreenBox
        x={1730}
        y={730}
        width={320}
        amount={progress(at(5), 0.2, 0.4)}
        lines={["番号を確認", "してください"]}
      />
    </Stage>
  );
}
