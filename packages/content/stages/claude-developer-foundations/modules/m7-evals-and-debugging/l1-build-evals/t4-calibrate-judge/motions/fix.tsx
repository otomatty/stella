// 文と動きの対応 (左にコード、右に二つの札)
// 0 「採点器の指示を、規約と照らす形に直します。」2 行目が書き換わる。
// 1 「根拠が足りないときは、Unknown と答えさせます。」3 行目が書き換わる。
// 2 「直したあとは、調整に使っていない回答で確かめます。」右に「調整に使った回答」(薄く) と「使っていない回答」(ピンクの枠)。
// 3 「同じように、人の判定と照合します。」下に「誤合格 0 件」の札。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { PANE2, rubricAfter, rubricBefore } from "./lib/data";
import { Chip, colors, Frame, Panel, progress, Stage, useBeats, useTime } from "./lib/kit";

export default function Fix({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.8, 4, 3]);
  const time = useTime();
  return (
    <Stage>
      <CodePane
        lines={rubricBefore}
        {...PANE2}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [0, 1, 2, 3] },
          { at: beats[3].start, lines: [3] },
        ]}
        swaps={[
          { line: 1, to: rubricAfter[1], at: beats[0].start + 0.3 },
          { line: 2, to: rubricAfter[2], at: beats[1].start + 0.3 },
        ]}
        underlines={[
          {
            line: 1,
            text: "規約の期限と一致するか",
            color: colors.input,
            from: beats[0].start + 0.6,
          },
          { line: 2, text: "Unknown", color: colors.accent, from: beats[1].start + 0.6 },
        ]}
      />
      <Panel
        x={1060}
        y={260}
        w={760}
        h={150}
        color={colors.gray}
        amount={progress(at(2), 0, 0.4)}
        opacity={1 - 0.5 * progress(at(2), 0.8, 0.3)}
      >
        <text x={34} y={60} fontSize={32} fill={colors.soft}>
          調整に使った回答
        </text>
        <text x={34} y={115} fontSize={44} fontWeight={700} fill={colors.soft}>
          R1 〜 R5
        </text>
      </Panel>
      <Panel
        x={1060}
        y={470}
        w={760}
        h={150}
        color={colors.accent}
        amount={progress(at(2), 0.8, 0.4)}
      >
        <text x={34} y={60} fontSize={32} fill={colors.ink}>
          調整に使っていない回答
        </text>
        <text x={34} y={115} fontSize={44} fontWeight={700} fill={colors.ink}>
          R21 〜 R25
        </text>
      </Panel>
      <Frame x={1052} y={462} w={776} h={166} amount={progress(at(2), 1.2, 0.3)} />
      <Chip
        x={1440}
        y={780}
        text="誤合格 0 件"
        color={colors.ok}
        solid
        font={48}
        amount={progress(at(3), 0.4, 0.4)}
      />
    </Stage>
  );
}
