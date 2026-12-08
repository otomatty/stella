// 文と動きの対応 (左に Skill の置き場所、右に届く人)
// 0 「返品の案内の Skill は、置く場所で届く人が変わります。」コードの枠 (パス 2 本) が出る。
// 1 「個人用のフォルダーに置くと、自分のすべてのプロジェクトで使えます。」1 行目を明るくする。右に「自分だけ」の札。
// 2 「リポジトリに置いてコミットすると、チームにも届きます。」2 行目を明るくする。右に「リポジトリの全員」の札。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, colors, progress, Stage, useBeats, useSeconds } from "./lib/kit";

const LINES = ["~/.claude/skills/returns-guide/SKILL.md", ".claude/skills/returns-guide/SKILL.md"];

export default function PlaceMine({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={420}
        width={976}
        fontSize={36}
        time={time}
        lit={[
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [1] },
        ]}
        underlines={[
          {
            line: 0,
            text: "~/.claude/skills",
            color: colors.skill,
            from: beats[1].start,
            to: beats[2].start,
          },
          { line: 1, text: ".claude/skills", color: colors.skill, from: beats[2].start },
        ]}
      />
      <Card
        x={1480}
        y={440}
        w={640}
        h={150}
        lines={["自分だけ", "自分のすべてのプロジェクト"]}
        stroke={colors.skill}
        amount={progress(at(1), 0.1, 0.45)}
      />
      <Card
        x={1480}
        y={680}
        w={640}
        h={150}
        lines={["このリポジトリの全員", "コミットして配る"]}
        stroke={colors.skill}
        amount={progress(at(2), 0.1, 0.45)}
      />
    </Stage>
  );
}
