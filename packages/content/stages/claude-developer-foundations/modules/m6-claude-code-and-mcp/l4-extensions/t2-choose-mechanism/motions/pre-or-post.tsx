// 文と動きの対応 (左に設定ファイルのコード、右に同じ Edit の流れ)
// 0 「承認済みの原本に、Edit が実行されようとしています。」2 行目を明るくする。「Edit」の札から原本へ線が伸びる。
// 1 「PostToolUse は、ツールを実行したあとに動きます。」1 行目を明るくし PostToolUse に琥珀の下線。原本の右 (あと) に琥珀のフックの札。
// 2 「このとき原本は、すでに変更されています。」原本をピンクの枠で囲み、赤い「変更済み」の札。
// 3 「PreToolUse は、ツールを実行する前に動きます。」1 行目が PreToolUse に置き換わり、フックが原本の手前へ移る。
// 4 「ここで拒否すれば、原本は変わりません。」フックと原本の間に赤い ✕。緑の「変更なし」の札。
// 5 「実行の前に止めたいなら、PreToolUse を選びます。」1 行目を明るくする。フックに緑の ○。
//
// 主な矩形 [x, y, 幅, 高さ]: コード [24,300,976,330]、流れ [1060,380,840,420]。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Pill, Sheet, XMark } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useTime } from "./lib/shared";

const LINES = [
  '"PostToolUse": [{',
  '  "matcher": "Edit|Write",',
  '  "hooks": [{',
  '    "type": "command",',
  '    "command": ".claude/hooks/protect.sh"',
  "  }]",
  "}]",
];
const Y = 560;

export default function PreOrPost({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.4, 3.0, 3.4, 3.0, 3.6]);
  const time = useTime();
  const swap = progress(at(3), 0.3, 0.8);
  const hookX = 1740 - 290 * swap;
  const fileX = 1450 + 290 * swap;
  const hookAmount = progress(at(1), 0.3, 0.4);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={24}
        y={300}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [0] },
          { at: beats[3].start, lines: [0] },
          { at: beats[4].start, lines: [0] },
          { at: beats[5].start, lines: [0] },
        ]}
        underlines={[
          { line: 0, text: "PostToolUse", color: colors.amber, from: beats[1].start },
          { line: 0, text: "PreToolUse", color: colors.amber, from: beats[3].start },
        ]}
        swaps={[{ line: 0, to: '"PreToolUse": [{', at: beats[3].start }]}
      />
      <path
        d={`M 1210 ${Y} H 1790`}
        stroke={colors.gray}
        strokeWidth={8}
        strokeLinecap="round"
        opacity={progress(at(0), 0.4, 0.4)}
      />
      <Pill x={1140} y={Y} text="Edit" font={36} mono amount={progress(at(0), 0, 0.4)} />
      <Sheet
        x={fileX}
        y={Y}
        w={180}
        h={220}
        color={colors.ink}
        rows={3}
        amount={progress(at(0), 0.2, 0.4)}
        frame={progress(at(2), 0.2, 0.3) * (1 - progress(at(3), 0, 0.2))}
      />
      <Pill
        x={fileX}
        y={Y - 160}
        text="承認済みの原本"
        font={30}
        amount={progress(at(0), 0.4, 0.4)}
      />
      <Pill
        x={hookX}
        y={Y}
        text="フック"
        font={34}
        fill={colors.amber}
        color="white"
        amount={hookAmount}
      />
      <Pill
        x={fileX}
        y={Y + 160}
        text="変更済み"
        font={30}
        fill="white"
        stroke={colors.red}
        amount={progress(at(2), 0.3, 0.4) * (1 - progress(at(3), 0, 0.2))}
      />
      <Pill
        x={fileX}
        y={Y + 160}
        text="変更なし"
        font={30}
        fill="white"
        stroke={colors.green}
        amount={progress(at(4), 0.5, 0.4)}
      />
      <XMark x={1595} y={Y} amount={progress(at(4), 0.1, 0.3)} size={30} />
      <Appear x={hookX} y={Y + 90} amount={progress(at(5), 0.2, 0.4)}>
        <circle r={26} fill="none" stroke={colors.green} strokeWidth={7} />
      </Appear>
    </Stage>
  );
}
