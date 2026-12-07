// 文と動きの対応 (左に settings.json の 9 行、右に呼び出しの流れ)
// 0 「フックは、設定ファイルの hooks に登録します。」2 行目を明るくする。
// 1 「PreToolUse は、ツールを使う前に動くフックです。」3 行目を明るくし、右に Edit → PreToolUse → 実行 の流れ。
// 2 「matcher には、対象のツールを書きます。」4 行目を明るくし、Read の札が出て、フックを通らず実行へ進む。
// 3 「command には、さきほどのスクリプトを指定します。」6 行目を明るくし、フックの下にスクリプトの名前。
// 4 「共有の設定に置けば、チーム全員に効きます。」下に「.claude/settings.json → チーム全員」。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Down, MONO, Right, Tag } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const LINES = [
  "{",
  '  "hooks": {',
  '    "PreToolUse": [{',
  '      "matcher": "Edit|Write",',
  '      "hooks": [{ "type": "command",',
  '        "command": ".claude/hooks/protect-files.sh" }]',
  "    }]",
  "  }",
  "}",
];

export default function Register({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [2.4, 2.8, 2.4, 3, 3]);
  const chain = progress(at(1), 0.2, 0.5);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={330}
        width={976}
        fontSize={28}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [5] },
          { at: beats[4].start, lines: [] },
        ]}
        underlines={[
          {
            line: 3,
            text: "Edit|Write",
            color: "#F4F4F6",
            from: beats[2].start,
            to: beats[3].start,
          },
        ]}
      />
      <Tag text="Edit" mono x={1560} y={300} amount={chain} />
      <Down x={1560} y1={345} y2={420} draw={chain} />
      <Appear x={1560} y={480} amount={chain}>
        <rect x={-130} y={-48} width={260} height={96} rx={16} fill={colors.ink} />
        <text
          y={12}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={30}
          fontWeight={600}
          fill="white"
        >
          PreToolUse
        </text>
      </Appear>
      <Down x={1560} y1={585} y2={640} draw={chain} />
      <Tag text="実行" x={1560} y={695} amount={chain} />
      <Tag text="Read" mono x={1190} y={300} amount={progress(at(2), 0.2, 0.4)} />
      <Down x={1190} y1={345} y2={640} color="#8A8A94" draw={progress(at(2), 0.5, 0.6)} />
      <text
        x={1560}
        y={565}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize={26}
        fill={colors.ink}
        opacity={progress(at(3), 0.2, 0.4)}
      >
        protect-files.sh
      </text>
      <Tag
        text=".claude/settings.json"
        mono
        font={26}
        x={1290}
        y={850}
        amount={progress(at(4), 0, 0.4)}
      />
      <Right y={850} x1={1500} x2={1580} draw={progress(at(4), 0.4, 0.4)} />
      <Tag text="チーム全員" font={28} x={1730} y={850} amount={progress(at(4), 0.7, 0.4)} />
    </Stage>
  );
}
