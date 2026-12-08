// 文と動きの対応 (左にコード、右に親と サブエージェントの枠)
// 0 「任せる相手は、agents で定義します。」1・2 行目を明るくする。上に「親のエージェント」の札、下に橙の枠 letter-writer が出る。
// (用語「サブエージェント」の文は共通処理が重ねて出す。以降の番号は beats の添字)
// 1 「description には、いつ任せるかを書きます。」3 行目を明るくする。枠の中に description の行が出る。
// 2 「prompt には、サブエージェント自身の指示を書きます。」4 行目を明るくする。prompt の行が出る。
// 3 「tools には、使えるツールを絞って書きます。」5 行目を明るくする。tools の行が出る。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { SubBox } from "./lib/agents";
import { Chip, colors, MONO } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "agents: {",
  '  "letter-writer": {',
  '    description: "返品の案内文を書くときに使う",',
  '    prompt: "あなたは返品の案内文の担当です。",',
  '    tools: ["Read"],',
  "  },",
  "},",
];

const rows = [
  { key: "description", value: "いつ任せるか" },
  { key: "prompt", value: "自分の指示" },
  { key: "tools", value: "使えるツール" },
];

export default function Define({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.0, 3.0, 3.6, 3.6]);
  const amounts = [progress(at(1), 0.2, 0.4), progress(at(2), 0.2, 0.4), progress(at(3), 0.2, 0.4)];
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={290}
        width={1000}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [4] },
        ]}
        underlines={[{ line: 0, text: "agents", color: colors.sdk, from: beats[0].start }]}
      />
      <Chip
        x={1460}
        y={230}
        text="親のエージェント"
        color={colors.claude}
        solid
        font={32}
        amount={progress(at(0), 0, 0.4)}
      />
      <SubBox
        x={1090}
        y={430}
        w={740}
        h={470}
        title="letter-writer"
        amount={progress(at(0), 0.5, 0.4)}
      />
      {rows.map((row, i) => (
        <Appear key={row.key} x={1460} y={560 + i * 115} amount={amounts[i]}>
          <rect x={-320} y={-42} width={640} height={84} rx={14} fill={colors.gray} />
          <text x={-290} y={10} fontFamily={MONO} fontSize={30} fontWeight={700} fill={colors.sdk}>
            {row.key}
          </text>
          <text x={-60} y={10} fontSize={28} fill={colors.ink}>
            {row.value}
          </text>
        </Appear>
      ))}
    </Stage>
  );
}
