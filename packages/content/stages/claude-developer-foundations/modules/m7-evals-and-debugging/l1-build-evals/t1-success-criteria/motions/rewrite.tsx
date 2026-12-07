// 文と動きの対応 (左にコード、右に札と表)
// 0 「まず、何を達成したいかを、具体的に書きます。」2 行目が書き換わり、右に「具体的」の札。
// 1 「次に、何で測るかを、決めます。」3 行目が書き換わり、右に「測れる」の札。
// (用語「成功の基準」の文は共通処理が重ねて出す。以降の番号は beats の添字)
// 2 「目標は、数で決めます。」4 行目が書き換わり、右に「数で決める」の札。
// 3 「基準が決まれば、変更のたびに、結果を数字で比べられます。」右に前と後の割合の表。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { fixedLines, PANE, vagueLines } from "./lib/criteria";
import { Chip, colors, progress, Stage, Table, useBeats, useTime } from "./lib/kit";

export default function Rewrite({ beats }: MotionProps) {
  const at = useBeats(beats, [3.2, 2.6, 2.4, 4]);
  const time = useTime();
  return (
    <Stage>
      <CodePane
        lines={vagueLines}
        {...PANE}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [0, 1, 2, 3] },
        ]}
        swaps={[
          { line: 1, to: fixedLines[1], at: beats[0].start + 0.3 },
          { line: 2, to: fixedLines[2], at: beats[1].start + 0.3 },
          { line: 3, to: fixedLines[3], at: beats[2].start + 0.3 },
        ]}
        underlines={[
          {
            line: 1,
            text: "返品の期限を、規約どおりに答える",
            color: colors.input,
            from: beats[0].start + 0.6,
          },
          {
            line: 2,
            text: "期限を答えた返答の割合",
            color: colors.claude,
            from: beats[1].start + 0.6,
          },
          { line: 3, text: "98% 以上", color: colors.accent, from: beats[2].start + 0.6 },
        ]}
      />
      <Chip
        x={1300}
        y={340}
        text="具体的"
        color={colors.input}
        solid
        amount={progress(at(0), 0.5, 0.4)}
        font={40}
      />
      <Chip
        x={1300}
        y={470}
        text="測れる"
        color={colors.claude}
        solid
        amount={progress(at(1), 0.5, 0.4)}
        font={40}
      />
      <Chip
        x={1300}
        y={600}
        text="数で決める"
        color={colors.accent}
        solid
        amount={progress(at(2), 0.5, 0.4)}
        font={40}
      />
      <Table
        x={1020}
        y={680}
        rowH={70}
        font={30}
        head={progress(at(3), 0, 0.3)}
        cols={[
          { w: 440, head: "プロンプト" },
          { w: 170, head: "割合", align: "middle" },
          { w: 170, head: "目標", align: "middle" },
        ]}
        rows={[
          [{ t: "直す前" }, { t: "90%", color: colors.ng, bold: true }, { mark: "ng" }],
          [{ t: "直した後" }, { t: "98%", color: colors.ok, bold: true }, { mark: "ok" }],
        ]}
        rowAmounts={[progress(at(3), 0.5, 0.4), progress(at(3), 1.4, 0.4)]}
      />
    </Stage>
  );
}
