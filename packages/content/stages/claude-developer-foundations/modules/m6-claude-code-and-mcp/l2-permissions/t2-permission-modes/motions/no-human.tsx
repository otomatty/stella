// 文と動きの対応 (左に起動のコマンド 1 行、右に確認が要る操作と 2 つのモード)
// 0 「人が見ていない実行もあります。」コマンドが出て、右上に紫の「確認が要る操作」の札。
// 1 「auto は、分類するモデルが、人の代わりに操作を審査します。」1 行目を明るくし、auto の枠が出る。
// 2 「dontAsk は、確認が要る操作を、すべて拒否します。」dontAsk の枠と赤の ✕。
// 3 「どのモードでも、拒否のルールは効きます。」下に赤の「拒否のルール」の札。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Cross, Panel, Tag } from "./lib/parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

const LINES = ["claude --permission-mode auto"];

export default function NoHuman({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [1.6, 3.2, 3, 2.6]);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={420}
        width={976}
        fontSize={38}
        time={time}
        lit={[{ at: beats[1].start, lines: [0] }]}
        underlines={[
          { line: 0, text: "auto", color: "#F4F4F6", from: beats[1].start, to: beats[2].start },
        ]}
      />
      <Tag
        text="確認が要る操作"
        fill={colors.ask}
        color="white"
        stroke={colors.ask}
        x={1475}
        y={240}
        amount={progress(at(0), 0.3, 0.4)}
      />
      <Panel x={1090} y={330} w={770} h={200} title="auto" amount={progress(at(1), 0, 0.5)}>
        <text x={1130} y={460} fontSize={32} fontWeight={600} fill={colors.ink}>
          分類するモデルが審査する
        </text>
      </Panel>
      <Panel x={1090} y={570} w={770} h={200} title="dontAsk" amount={progress(at(2), 0, 0.5)}>
        <text x={1130} y={700} fontSize={32} fontWeight={600} fill={colors.ink}>
          確認が要る操作は拒否される
        </text>
        <Cross x={1790} y={670} size={26} amount={progress(at(2), 0.5, 0.3)} />
      </Panel>
      <Tag
        text="拒否のルールは、どのモードでも効く"
        fill="white"
        color={colors.deny}
        stroke={colors.deny}
        x={1475}
        y={890}
        amount={progress(at(3), 0, 0.5)}
      />
    </Stage>
  );
}
