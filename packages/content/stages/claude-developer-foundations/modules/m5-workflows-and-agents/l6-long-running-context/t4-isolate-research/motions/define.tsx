// 文と動きの対応 (左にコード 8 行、右に調査担当の札)
// 0 「調べる担当を、サブエージェントとして定義します。」右に紫の札「research-assistant」。
// 1 「agents に、名前を付けて渡します。」2〜3 行目を明るくする。
// 2 「description で、いつ使うかを伝えます。」4 行目を明るくし、札に description。
// 3 「prompt で、報告の形を決めます。」5 行目を明るくし、札に prompt。
// 4 「tools は、使える道具を絞ります。」6 行目を明るくし、札に Read・Grep・Glob。
// 5 「Agent も、allowed_tools に入れておきます。」1 行目を明るくし、親の札から矢印。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Blk, colors, progress, Stage, useBeats, useSeconds } from "./lib/kit";

const LINES = [
  'allowed_tools=["Read", "Grep", "Glob", "Agent"],',
  "agents={",
  '    "research-assistant": AgentDefinition(',
  '        description="Reads warehouse records.",',
  '        prompt="Reply in one line each.",',
  '        tools=["Read", "Grep", "Glob"],',
  "    ),",
  "},",
];
const X = 1140;
const W = 640;

export default function Define({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const card = progress(at(0), 0, 0.5);
  const desc = progress(at(2), 0, 0.4);
  const prompt = progress(at(3), 0, 0.4);
  const tools = progress(at(4), 0, 0.4);
  const parent = progress(at(5), 0, 0.4);
  const link = progress(at(5), 0.3, 0.5);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={260}
        width={976}
        time={time}
        lit={[
          { at: beats[1].start, lines: [1, 2] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [4] },
          { at: beats[4].start, lines: [5] },
          { at: beats[5].start, lines: [0] },
        ]}
      />
      <Blk
        x={X}
        y={420}
        w={W}
        h={90}
        lines={["research-assistant"]}
        mono
        fill={colors.violet}
        ink="white"
        amount={card}
      />
      <Blk x={X} y={530} w={W} h={70} lines={["いつ使うか"]} amount={desc} />
      <Blk x={X} y={620} w={W} h={70} lines={["報告の形"]} amount={prompt} />
      <Blk x={X} y={710} w={W} h={70} lines={["Read ・ Grep ・ Glob"]} mono amount={tools} />
      <Blk
        x={X}
        y={170}
        w={W}
        h={90}
        lines={["親"]}
        fill={colors.blue}
        ink="white"
        amount={parent}
      />
      <Arrow
        from={{ x: X + W / 2, y: 270 }}
        to={{ x: X + W / 2, y: 410 }}
        amount={link}
        color={colors.violet}
      />
    </Stage>
  );
}
