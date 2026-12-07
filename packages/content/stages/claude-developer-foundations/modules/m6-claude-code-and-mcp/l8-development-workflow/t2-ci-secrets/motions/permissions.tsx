// 文と動きの対応 (組み立てる。前の場面の続き。コードは 8 行そろっていて、図には依頼・枠・モデルの札が出ている)
// 0 「承認が要るツールの呼び出しは、dontAsk で拒否します。」7 行目を明るくし dontAsk に青の下線。Edit・Bash の札に赤の✕。
// 1 「読み取りの Read は、allowedTools で許可します。」8 行目を明るくし "Read" に青の下線。Read の札 (青) に緑の○。
// 2 「これで、キーを渡し、読み取りだけを許可した要約が動きます。」コードの全行を明るくし、ツールの 3 枚を囲む。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors } from "./lib/parts";
import { progress, Stage, useBeats, useTime } from "./lib/shared";
import { ToolsCode, ToolsFigure } from "./lib/tools-view";

export default function Permissions({ beats }: MotionProps) {
  const time = useTime();
  const at = useBeats(beats, [3, 2.8, 3]);
  return (
    <Stage>
      <ToolsCode
        time={time}
        lit={[
          { at: beats[0].start, lines: [6] },
          { at: beats[1].start, lines: [7] },
          { at: beats[2].start, lines: [0, 1, 2, 3, 4, 5, 6, 7] },
        ]}
        underlines={[
          {
            line: 6,
            text: "dontAsk",
            color: colors.tool,
            from: beats[0].start,
            to: beats[1].start,
          },
          { line: 7, text: '"Read"', color: colors.tool, from: beats[1].start },
        ]}
      />
      <ToolsFigure
        prompt={1}
        frame={1}
        model={1}
        deny={progress(at(0), 0, 0.4)}
        allow={progress(at(1), 0, 0.4)}
        end={progress(at(2), 0, 0.4)}
      />
    </Stage>
  );
}
