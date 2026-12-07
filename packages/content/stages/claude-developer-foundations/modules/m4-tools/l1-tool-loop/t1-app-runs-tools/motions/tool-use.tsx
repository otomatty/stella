// 文と動きの対応 (左にコード、右に図)
// 0 「Claude は、ツールの呼び出しを、応答で求めます。」2 行目 stop_reason を明るくする。右下に Claude の席、上に点線の空の札。
// (用語「tool_use」の文は共通処理が重ねて出す。以降の番号は beats の添字)
// 1 「content に、呼び出しの内容が入っています。」3〜8 行目。札が実線になり見出しが付く。
// 2 「name は、使いたいツールの名前です。」6 行目に青の下線。札の name の行。
// 3 「input は、ツールに渡す入力です。」7 行目。札の input の行。
// 4 「id は、この呼び出しを区別する値です。」5 行目にピンクの下線。札の id の行。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, ClaudeDesk, colors, Slip } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "{",
  '  "stop_reason": "tool_use",',
  '  "content": [{',
  '    "type": "tool_use",',
  '    "id": "toolu_01A09q90qw90lq917835lq9",',
  '    "name": "get_order_status",',
  '    "input": { "order_id": "A-1042" }',
  "  }]",
  "}",
];

export default function ToolUse({ beats }: MotionProps) {
  const at = useBeats(beats, [3.2, 3.0, 2.6, 2.4, 3.0]);
  const time = useSeconds();
  const rows = [
    { text: "id  toolu_01A0…", color: colors.accent, opacity: progress(at(4), 0.2, 0.4) },
    { text: "name  get_order_status", color: colors.app, opacity: progress(at(2), 0.2, 0.4) },
    { text: "input  order_id A-1042", opacity: progress(at(3), 0.2, 0.4) },
  ];
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={280}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [2, 3, 4, 5, 6, 7] },
          { at: beats[2].start, lines: [5] },
          { at: beats[3].start, lines: [6] },
          { at: beats[4].start, lines: [4] },
        ]}
        underlines={[
          { line: 5, text: '"get_order_status"', color: colors.app, from: beats[2].start },
          { line: 4, text: '"id"', color: colors.accent, from: beats[4].start },
        ]}
      />
      <Appear x={1640} y={900} amount={progress(at(0), 0, 0.4)}>
        <g transform="scale(0.5)">
          <ClaudeDesk time={time} reading={progress(at(0), 0.4, 0.5)} />
        </g>
      </Appear>
      <Arrow
        from={{ x: 1640, y: 600 }}
        to={{ x: 1560, y: 480 }}
        color={colors.accent}
        draw={progress(at(0), 1.4, 0.5)}
      />
      <Slip
        x={1450}
        y={250}
        width={640}
        title={at(1) > 0.2 ? "tool_use ブロック" : "呼び出しの求め"}
        titleColor={colors.accent}
        rows={rows}
        border={colors.accent}
        dashed={at(1) < 0.2 && at(2) < 0.01}
        amount={progress(at(0), 1.0, 0.4)}
      />
    </Stage>
  );
}
