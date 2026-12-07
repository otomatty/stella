// 文と動きの対応 (左にコード 2 行、右に図。サーバーから出る 2 本の道)
// 0 「stdio のサーバーに、起動のログを足したいと思います。」右にサーバーの札。
// 1 「ログは、どこへ書けばよいでしょうか。」サーバーから 2 本の道 (標準出力・標準エラー) が伸び、真ん中に疑問の印。
// 2 「標準出力には、MCP のメッセージだけを流します。」上の道の先に「MCP のメッセージ」が出て、ピンクの枠。
// 3 「標準出力に、メッセージ以外は書けません。」0 行目を明るくし、右に赤の ✕。
// 4 「ログは、標準エラーへ書きます。」1 行目を明るくし、右に緑の ○。下の道の先に「ログ」が出て、ピンクの枠。
//
// 主な矩形 [x, y, 幅, 高さ]: コード [40,360,976,146]、サーバー [1060,400,220,240]、道の札 [1360,*,220,76]、行き先 [1620,*,260,76]。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import { GREEN, RED } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Arrow, colors, progress, Stage, Tag, useBeats, useSeconds } from "./lib/kit";
import { Block } from "./lib/parts";

const LINES = ['process.stdout.write("started\\n");', 'process.stderr.write("started\\n");'];
const ROW_A = 470;
const ROW_B = 650;

export default function Log({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const lanes = progress(at(1), 0, 0.4);
  const focusA = progress(at(2), 0, 0.3) * (1 - progress(at(3), 0, 0.3));
  const focusB = progress(at(4), 0, 0.3);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={420}
        width={976}
        time={time}
        fontSize={34}
        lit={[
          { at: beats[3].start, lines: [0] },
          { at: beats[4].start, lines: [1] },
        ]}
        underlines={[
          { line: 0, text: "stdout", color: colors.stdio, from: beats[3].start },
          { line: 1, text: "stderr", color: colors.log, from: beats[4].start },
        ]}
      />
      <Appear x={900} y={474} amount={progress(at(3), 0, 0.3)}>
        <path
          d="M -16 -16 L 16 16 M 16 -16 L -16 16"
          fill="none"
          stroke={RED}
          strokeWidth={6}
          strokeLinecap="round"
        />
      </Appear>
      <Appear x={900} y={525} amount={progress(at(4), 0, 0.3)}>
        <circle r={20} fill="none" stroke={GREEN} strokeWidth={6} />
      </Appear>
      <Block
        x={1060}
        y={410}
        w={220}
        h={300}
        fill={colors.ink}
        text="サーバー"
        amount={progress(at(0), 0, 0.4)}
      />
      <Arrow
        from={{ x: 1296, y: ROW_A }}
        to={{ x: 1346, y: ROW_A }}
        color={colors.stdio}
        amount={lanes}
      />
      <Arrow
        from={{ x: 1296, y: ROW_B }}
        to={{ x: 1346, y: ROW_B }}
        color={colors.log}
        amount={lanes}
      />
      <Tag x={1480} y={ROW_A} w={220} fill={colors.stdio} text="標準出力" amount={lanes} />
      <Tag x={1480} y={ROW_B} w={220} fill={colors.log} text="標準エラー" amount={lanes} />
      <Appear x={1700} y={560} amount={lanes * (1 - progress(at(2), 0, 0.2))}>
        <circle r={28} fill="white" stroke={colors.accent} strokeWidth={5} />
        <text y={12} textAnchor="middle" fontSize={36} fontWeight={700} fill={colors.accent}>
          ?
        </text>
      </Appear>
      <Block
        x={1620}
        y={ROW_A - 38}
        w={260}
        h={76}
        fill={colors.gray}
        text="MCP のメッセージ"
        color={colors.ink}
        amount={progress(at(2), 0, 0.4)}
        focus={focusA}
        font={28}
      />
      <Block
        x={1620}
        y={ROW_B - 38}
        w={260}
        h={76}
        fill={colors.gray}
        text="ログ"
        color={colors.ink}
        amount={progress(at(4), 0.2, 0.4)}
        focus={focusB}
        font={28}
      />
    </Stage>
  );
}
