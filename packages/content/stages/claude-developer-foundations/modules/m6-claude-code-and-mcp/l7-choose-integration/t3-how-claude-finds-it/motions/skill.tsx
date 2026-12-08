// 文と動きの対応 (左に SKILL.md、右に Claude の文脈。紫 = Skill)
// 0 「Skill は、起動時に、名前と説明だけが読み込まれます。」2・3 行目を明るくする。文脈の枠に紫の札「名前と説明」が出る。
// 1 「本文は、まだ文脈に入っていません。」6〜8 行目を明るくする。枠の中に破線の空の札「本文」が出る。
// 2 「利用者が、月次の返品集計を頼みました。」上に依頼の札が出る。
// 3 「依頼が説明に当てはまると、使うことが決まります。」依頼から「名前と説明」へ矢印。3 行目を明るくしピンクの枠。
// 4 「当てはまると、本文が文脈に入ります。」破線の札が紫の実線の札「SKILL.md の本文」に変わる。
// 5 「説明には、何をするかと、いつ使うかを書きます。」3 行目を明るくし、description に紫の下線。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  Arrow,
  Card,
  colors,
  Focus,
  progress,
  Stage,
  useBeats,
  useSeconds,
} from "./lib/kit";

const LINES = [
  "---",
  "name: monthly-returns",
  "description: 月次の返品集計の手順。集計を頼まれたら使う",
  "---",
  "# 手順",
  "1. 返品の一覧を集める",
  "2. 理由ごとに数える",
];

export default function Skill({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const body = progress(at(4), 0, 0.5);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={330}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1, 2] },
          { at: beats[1].start, lines: [4, 5, 6] },
          { at: beats[3].start, lines: [2] },
          { at: beats[4].start, lines: [4, 5, 6] },
          { at: beats[5].start, lines: [2] },
        ]}
        underlines={[{ line: 2, text: "description", color: colors.skill, from: beats[5].start }]}
      />
      <Appear x={1480} y={580} amount={progress(at(0), 0, 0.45)}>
        <rect
          x={-400}
          y={-250}
          width={800}
          height={500}
          rx={24}
          fill="none"
          stroke={colors.other}
          strokeWidth={5}
        />
        <text x={-370} y={-202} fontSize={28} fontWeight={600} fill={colors.other}>
          Claude の文脈
        </text>
      </Appear>
      <Card
        x={1480}
        y={520}
        w={600}
        h={100}
        lines={["名前と説明"]}
        stroke={colors.skill}
        amount={progress(at(0), 0.3, 0.4)}
      />
      <Card
        x={1480}
        y={690}
        w={600}
        h={100}
        lines={["本文 (まだ入っていない)"]}
        stroke={colors.muted}
        dashed
        amount={progress(at(1), 0, 0.4) * (1 - body)}
      />
      <Card
        x={1480}
        y={690}
        w={600}
        h={100}
        lines={["SKILL.md の本文"]}
        stroke={colors.skill}
        amount={body}
      />
      <Card
        x={1480}
        y={200}
        w={640}
        h={90}
        lines={["依頼: 月次の返品集計をして"]}
        fill={colors.gray}
        amount={progress(at(2), 0, 0.4)}
      />
      <Arrow
        x1={1480}
        y1={250}
        x2={1480}
        y2={465}
        amount={progress(at(3), 0, 0.4)}
        color={colors.skill}
      />
      <Focus
        x={1480}
        y={520}
        w={600}
        h={100}
        amount={progress(at(3), 0.4, 0.3) * (1 - progress(at(4), 0, 0.3))}
      />
    </Stage>
  );
}
