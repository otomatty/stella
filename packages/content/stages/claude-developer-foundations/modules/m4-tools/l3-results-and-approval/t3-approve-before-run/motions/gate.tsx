// 文と動きの対応 (左にコード、右に承認の分かれ道の図)
// 0 「承認されたときだけ、cancelOrder を呼びます。」4・5 行目。承認画面から cancelOrder の札へ矢印。緑の札「承認」。
// 1 「拒否されたら、実行しなかったことを、結果で返します。」6〜8 行目。承認画面から tool_result の札へ矢印。赤の札「拒否」。cancelOrder の札が薄くなる。
// 2 「どちらの場合も、結果は、Claude に返ります。」2 つの札から Claude の札へ矢印。
// 3 「ツールを実行するのはアプリなので、承認の処理もアプリに置けます。」承認画面の札をピンクの枠で囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import { GREEN, RED } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Chip, colors, Slip } from "./lib/parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "for (const block of response.content) {",
  '  if (block.type !== "tool_use") continue;',
  "  const ok = await askPerson(block.input);",
  "  if (ok) {",
  "    content = await cancelOrder(block.input);",
  "  } else {",
  '    content = "取り消しは実行されませんでした";',
  "  }",
  "}",
];

export default function Gate({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 4.0, 3.4, 4.2]);
  const time = useSeconds();
  const deny = progress(at(1), 0.2, 0.4);
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={300}
        width={1000}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [3, 4] },
          { at: beats[1].start, lines: [5, 6, 7] },
          { at: beats[2].start, lines: [0, 1, 2, 3, 4, 5, 6, 7, 8] },
          { at: beats[3].start, lines: [2] },
        ]}
        underlines={[
          { line: 4, text: "cancelOrder", color: colors.app, from: beats[0].start },
          { line: 2, text: "askPerson", color: colors.app, from: beats[3].start },
        ]}
      />
      <Slip
        x={1450}
        y={110}
        width={300}
        rows={[{ text: "承認画面", color: colors.app, weight: 600 }]}
        fontSize={30}
        border={colors.app}
        frame={progress(at(3), 0.2, 0.4)}
      />
      <Arrow
        from={{ x: 1380, y: 210 }}
        to={{ x: 1260, y: 330 }}
        color={GREEN}
        draw={progress(at(0), 0.3, 0.5)}
      />
      <Chip
        x={1215}
        y={255}
        text="承認"
        color={GREEN}
        font={24}
        amount={progress(at(0), 0.6, 0.4)}
      />
      <Arrow
        from={{ x: 1520, y: 210 }}
        to={{ x: 1640, y: 330 }}
        color={RED}
        draw={progress(at(1), 0.3, 0.5)}
      />
      <Chip x={1690} y={255} text="拒否" color={RED} font={24} amount={progress(at(1), 0.6, 0.4)} />
      <Slip
        x={1230}
        y={370}
        width={340}
        rows={[{ text: "cancelOrder" }]}
        fontSize={28}
        border={colors.app}
        amount={progress(at(0), 0.6, 0.4)}
        opacity={1 - 0.65 * deny}
      />
      <Slip
        x={1680}
        y={370}
        width={380}
        rows={[{ text: "実行されません" }]}
        fontSize={28}
        border={colors.app}
        amount={progress(at(1), 0.6, 0.4)}
      />
      <Arrow
        from={{ x: 1250, y: 470 }}
        to={{ x: 1400, y: 690 }}
        color={colors.ink}
        draw={progress(at(2), 0.3, 0.5)}
      />
      <Arrow
        from={{ x: 1680, y: 470 }}
        to={{ x: 1520, y: 690 }}
        color={colors.ink}
        draw={progress(at(2), 0.3, 0.5)}
      />
      <Chip
        x={1450}
        y={760}
        text="Claude"
        color={colors.claude}
        solid
        font={36}
        amount={progress(at(2), 0.1, 0.4)}
      />
    </Stage>
  );
}
