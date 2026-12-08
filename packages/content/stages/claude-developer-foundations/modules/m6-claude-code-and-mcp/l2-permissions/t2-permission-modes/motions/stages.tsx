// 文と動きの対応 (左に起動のコマンド 2 行、右に作業の 2 段)
// 0 「調査のあいだは、plan を選びます。」1 行目を明るくし、右上の枠「原因の調査」に plan の札。
// 1 「方針が承認されたら、acceptEdits に替えて修正します。」2 行目を明るくし、下向きの矢印と枠「承認された方針で修正」に acceptEdits の札。
// 2 「作業に要る操作だけを任せる考え方を、最小権限と呼びます。」(term。部品の beats には入らない) 2 つの枠が残る。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Down, Panel, Tag } from "./lib/parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

const LINES = ["claude --permission-mode plan", "claude --permission-mode acceptEdits"];

export default function Stages({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [2.2, 3.2]);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={420}
        width={976}
        fontSize={38}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1] },
        ]}
      />
      <Panel x={1190} y={250} w={620} h={250} title="原因の調査" amount={progress(at(0), 0, 0.5)}>
        <Tag text="plan" mono x={1500} y={400} font={34} amount={progress(at(0), 0.3, 0.4)} />
      </Panel>
      <Down x={1500} y1={515} y2={615} color={colors.ink} draw={progress(at(1), 0, 0.4)} />
      <Panel
        x={1190}
        y={630}
        w={620}
        h={250}
        title="承認された方針で修正"
        amount={progress(at(1), 0.1, 0.5)}
      >
        <Tag
          text="acceptEdits"
          mono
          x={1500}
          y={780}
          font={34}
          amount={progress(at(1), 0.4, 0.4)}
        />
      </Panel>
    </Stage>
  );
}
