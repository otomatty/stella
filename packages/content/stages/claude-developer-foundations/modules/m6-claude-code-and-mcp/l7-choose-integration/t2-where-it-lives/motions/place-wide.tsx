// 文と動きの対応 (左に Skill の置き場所、右に届く人)
// 0 「プラグインに入れると、有効にした場所で使えます。」1 行目を明るくする。右に「プラグインを有効にした場所」の札。
// 1 「組織の管理設定に置くと、組織の全員に届きます。」2 行目を明るくする。右に「組織の全員」の札。
// 2 「置く場所で、届く人が決まります。」コードの 2 行をどちらも明るくし、札 2 枚をピンクの枠で囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, colors, Focus, progress, Stage, useBeats, useSeconds } from "./lib/kit";

const LINES = ["<plugin>/skills/returns-guide/SKILL.md", "# 組織: managed settings のフォルダー"];

export default function PlaceWide({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const all = progress(at(2), 0, 0.3);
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
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [0, 1] },
        ]}
      />
      <Card
        x={1480}
        y={440}
        w={640}
        h={150}
        lines={["プラグインを有効にした場所", "プラグインごと配る"]}
        stroke={colors.other}
        amount={progress(at(0), 0.1, 0.45)}
      />
      <Card
        x={1480}
        y={680}
        w={640}
        h={150}
        lines={["組織の全員", "管理設定で配る"]}
        stroke={colors.other}
        amount={progress(at(1), 0.1, 0.45)}
      />
      <Focus x={1480} y={440} w={640} h={150} amount={all} />
      <Focus x={1480} y={680} w={640} h={150} amount={all} />
    </Stage>
  );
}
