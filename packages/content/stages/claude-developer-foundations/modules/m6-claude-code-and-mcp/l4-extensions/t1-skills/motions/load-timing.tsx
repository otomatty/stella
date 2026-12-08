// 文と動きの対応 (左に SKILL.md、右に 3 つの作業)
// 0 「セッションを始めると、読み込まれるのは description だけです。」3 行目を明るくし description に紫の下線。3 つの作業に「説明」の札が付く。
// 1 「配送先の修正や、返品の文面では、本文は読み込まれません。」本文の行を明るくする。2・3 つ目の作業をピンクの枠で囲む。
// 2 「在庫レポートを頼むと、Claude が説明から選びます。」3 行目を明るくする。1 つ目の作業をピンクの枠で囲む。
// 3 「そのとき初めて、本文の手順が読み込まれます。」本文の行を明るくする。1 つ目の作業に紫の紙が届く。
// 4 「担当者が、/stock-report と入力して呼ぶこともできます。」2 行目を明るくし stock-report に紫の下線。1 つ目の作業の上に「/stock-report」の札。
//
// 主な矩形 [x, y, 幅, 高さ]: コード [24,300,976,330]、作業 3 つ [1110,285,720,170] から 220 おき。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, colors } from "./lib/parts";
import { CARD_X, CARD_Y, CardChip, CardSheet, CommandChip, SessionCard } from "./lib/sessions";
import { SKILL_LINES } from "./lib/skill-lines";
import { progress, Stage, useBeats, useTime } from "./lib/shared";

export default function LoadTiming({ beats }: MotionProps) {
  const at = useBeats(beats, [3.6, 3.6, 3.0, 2.8, 3.4]);
  const time = useTime();
  const sheet = progress(at(3), 0.3, 0.5);
  return (
    <Stage>
      <CodePane
        lines={SKILL_LINES}
        x={24}
        y={300}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [2] },
          { at: beats[1].start, lines: [4, 5, 6] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [4, 5, 6] },
          { at: beats[4].start, lines: [1] },
        ]}
        underlines={[
          { line: 2, text: "description", color: colors.violet, from: beats[0].start },
          { line: 1, text: "stock-report", color: colors.violet, from: beats[4].start },
        ]}
      />
      <SessionCard index={0} frame={progress(at(2), 0.2, 0.3) * (1 - progress(at(3), 0, 0.2))}>
        <CardChip amount={progress(at(0), 0.3, 0.4) * (1 - sheet)} />
        <CardSheet color={colors.violet} amount={sheet} />
      </SessionCard>
      <SessionCard index={1} frame={progress(at(1), 0.2, 0.3) * (1 - progress(at(2), 0, 0.2))}>
        <CardChip amount={progress(at(0), 0.6, 0.4)} />
      </SessionCard>
      <SessionCard index={2} frame={progress(at(1), 0.2, 0.3) * (1 - progress(at(2), 0, 0.2))}>
        <CardChip amount={progress(at(0), 0.9, 0.4)} />
      </SessionCard>
      <CommandChip x={CARD_X} y={CARD_Y[0] - 150} amount={progress(at(4), 0.2, 0.4)} />
      <Arrow
        from={{ x: CARD_X, y: CARD_Y[0] - 118 }}
        to={{ x: CARD_X, y: CARD_Y[0] - 92 }}
        draw={progress(at(4), 0.5, 0.3)}
        color={colors.violet}
        width={5}
      />
    </Stage>
  );
}
