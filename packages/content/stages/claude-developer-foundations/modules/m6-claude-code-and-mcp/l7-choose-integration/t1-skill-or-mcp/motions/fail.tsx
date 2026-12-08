// 文と動きの対応 (左に SKILL.md、右に札)
// 0 「返品の手順と配送状況を、どちらも Skill に書いてみます。」コードの枠が出る。
// 1 「手順は、毎回同じなので、本文に書けます。」5 行目を明るくする。
// 2 「配送状況も、いまの値を本文に書き写しました。」6 行目を明るくし発送済みに紫の下線。紫の札「SKILL.md の写し」が出る。
// 3 「翌日、注文台帳では、配送が済みました。」青の札「注文台帳」が出る。
// 4 「でも、Skill の本文は、書き写した日のままです。」紫の札をピンクの枠で囲む。
// 5 「Claude は、古い値のまま答えてしまいます。」紫の札から「Claude の答え」へ矢印。答えに赤の ✕。
// 6 「本文に書けるのは、いつも同じ手順や知識です。」コードの 5 行目を明るくする。
// 7 「変わるデータは、外の台帳から取る必要があります。」青の札をピンクの枠で囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  Arrow,
  Card,
  colors,
  Cross,
  Focus,
  progress,
  Stage,
  useBeats,
  useSeconds,
} from "./lib/kit";

const LINES = [
  "---",
  "name: returns-help",
  "description: 返品の相談に答える手順",
  "---",
  "手順: 注文番号を聞き、期限を伝える",
  "配送状況: 発送済み",
];

export default function Fail({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const copyFocus = progress(at(4), 0, 0.3) * (1 - progress(at(5), 0, 0.3));
  const ledgerFocus = progress(at(7), 0, 0.3);
  return (
    <Stage>
      <Appear amount={progress(at(0), 0, 0.5)}>
        <CodePane
          lines={LINES}
          x={40}
          y={380}
          width={976}
          time={time}
          lit={[
            { at: beats[1].start, lines: [4] },
            { at: beats[2].start, lines: [5] },
            { at: beats[3].start, lines: [] },
            { at: beats[6].start, lines: [4] },
            { at: beats[7].start, lines: [] },
          ]}
          underlines={[
            {
              line: 5,
              text: "発送済み",
              color: colors.skill,
              from: beats[2].start,
              to: beats[6].start,
            },
          ]}
        />
      </Appear>
      <Card
        x={1450}
        y={330}
        w={720}
        h={150}
        lines={["SKILL.md の写し", "発送済み"]}
        stroke={colors.skill}
        amount={progress(at(2), 0.3, 0.45)}
      />
      <Focus x={1450} y={330} w={720} h={150} amount={copyFocus} />
      <Card
        x={1450}
        y={560}
        w={720}
        h={150}
        lines={["注文台帳 (いまの値)", "配達済み"]}
        stroke={colors.mcp}
        amount={progress(at(3), 0, 0.45)}
      />
      <Focus x={1450} y={560} w={720} h={150} amount={ledgerFocus} />
      <Arrow
        x1={1450}
        y1={415}
        x2={1450}
        y2={690}
        amount={progress(at(5), 0, 0.4)}
        color={colors.skill}
      />
      <Card
        x={1450}
        y={790}
        w={720}
        h={150}
        lines={["Claude の答え", "発送済みです"]}
        fill={colors.gray}
        amount={progress(at(5), 0.2, 0.4)}
      />
      <Cross x={1860} y={790} amount={progress(at(5), 0.6, 0.4)} />
    </Stage>
  );
}
