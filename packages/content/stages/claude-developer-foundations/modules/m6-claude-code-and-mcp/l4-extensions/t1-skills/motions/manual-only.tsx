// 文と動きの対応 (左に SKILL.md、右に作業)
// 0 「担当者が呼んだときだけ使う手順も、あります。」1 つ目の作業に「担当者が呼ぶ」の札。
// 1 「disable-model-invocation を true にします。」4 行目を明るくし disable-model-invocation に紫の下線。ロボットに赤い ✕。
// 2 「すると、Claude の文脈には、説明も入りません。」説明の札が点線の輪郭になる。
// 3 「担当者が /stock-report と入力したときだけ、本文が読み込まれます。」本文の 3 行 (6〜8 行目) を明るくする。「/stock-report」の札と、紫の紙が届く。
//
// 主な矩形 [x, y, 幅, 高さ]: コード [24,300,976,360]、作業 [1110,285,720,170]、ロボット [1130,660,300,300]。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import robot from "../assets/art/robot.png";
import { colors, Pill, Robot, XMark } from "./lib/parts";
import { CARD_X, CARD_Y, CardChip, CardSheet, CommandChip, SessionCard } from "./lib/sessions";
import { MANUAL_LINES } from "./lib/skill-lines";
import { progress, Stage, useBeats, useTime } from "./lib/shared";

export default function ManualOnly({ beats }: MotionProps) {
  const at = useBeats(beats, [2.8, 3.4, 3.0, 4.0]);
  const time = useTime();
  const sheet = progress(at(3), 0.8, 0.5);
  return (
    <Stage>
      <CodePane
        lines={MANUAL_LINES}
        x={24}
        y={300}
        width={976}
        time={time}
        lit={[
          { at: beats[1].start, lines: [3] },
          { at: beats[2].start, lines: [2, 3] },
          { at: beats[3].start, lines: [5, 6, 7] },
        ]}
        underlines={[
          { line: 3, text: "disable-model-invocation", color: colors.violet, from: beats[1].start },
        ]}
      />
      <SessionCard index={0} amount={progress(at(0), 0, 0.4)}>
        <CardChip amount={1 - progress(at(2), 0, 0.4)} />
        <CardChip amount={progress(at(2), 0, 0.4) * (1 - sheet)} dashed />
        <CardSheet color={colors.violet} amount={sheet} />
      </SessionCard>
      <Pill
        x={CARD_X - 200}
        y={CARD_Y[0] - 150}
        text="担当者が呼ぶ"
        font={30}
        amount={progress(at(0), 0.5, 0.4)}
      />
      <CommandChip x={CARD_X + 190} y={CARD_Y[0] - 150} amount={progress(at(3), 0.2, 0.4)} />
      <Robot src={robot} x={1470} y={740} size={380} amount={progress(at(1), 0, 0.4)} />
      <XMark x={1470} y={730} amount={progress(at(1), 0.8, 0.3)} size={70} />
    </Stage>
  );
}
