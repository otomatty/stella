// 文と動きの対応 (左に settings.json の中身、右にフォルダー図)
// 0 「チームで共有する設定は、プロジェクトの .claude フォルダーに置きます。」フォルダー図が出て、settings.json の行 (紫の札) をピンクの枠で囲む。
// 1 「フックの登録は、この hooks の項目に書きます。」左に中身の枠。2 行目を明るくする。
// 2 「ファイルはチーム全員が使うので、リポジトリに入れます。」settings.json の行の右に「リポジトリに入れる」の札。
// 3 「同僚が取得すると、同じフックが同僚の Claude Code でも動きます。」下に同僚の端末のフォルダー。settings.json の行 (紫の札) に緑の○。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Check, Chip, Label, TREE_ROW, TreeRow } from "./lib/parts";
import { Board, colors, useSeconds, widthOf } from "./lib/shared";

const LINES = [
  "{",
  '  "hooks": { "PreToolUse": [{',
  '    "matcher": "Edit|Write",',
  '    "hooks": [{ "type": "command",',
  '    "command": ".claude/hooks/protect-files.sh"',
  "    }]",
  "  }] }",
  "}",
];
const ROWS = [
  { d: 0, n: "order-support/", dir: true },
  { d: 1, n: ".claude/", dir: true },
  { d: 2, n: "settings.json", f: colors.violet },
  { d: 2, n: "hooks/", dir: true },
  { d: 3, n: "protect-files.sh" },
] as const;
const TX = 1130;
const TY = 330;
const BOX = [TX + 80 + 34, TY + 2 * TREE_ROW + 5, widthOf("settings.json", 28) + 20, 40] as const;

export default function SharedFile({ beats }: MotionProps) {
  const time = useSeconds();
  return (
    <Board
      beats={beats}
      items={[
        ...ROWS.map((r, i) => ({
          show: 0,
          delay: i * 0.08,
          ring: i === 2 ? { box: BOX, from: 0, to: 1 } : undefined,
          children: (
            <TreeRow
              x={TX}
              y={TY + i * TREE_ROW}
              depth={r.d}
              name={r.n}
              dir={"dir" in r}
              fill={"f" in r ? r.f : undefined}
            />
          ),
        })),
        {
          show: 1,
          children: (
            <g>
              <Label
                x={64}
                y={314}
                text=".claude/settings.json"
                mono
                color={colors.violet}
                font={26}
                weight={700}
              />
              <CodePane
                lines={LINES}
                x={40}
                y={330}
                width={1000}
                time={time}
                lit={[{ at: beats[1].start, lines: [1] }]}
              />
            </g>
          ),
        },
        {
          show: 2,
          children: (
            <Chip
              x={1700}
              y={TY + 2 * TREE_ROW + 25}
              text="リポジトリに入れる"
              fill={colors.green}
              font={26}
            />
          ),
        },
        {
          show: 3,
          children: (
            <g>
              <Label x={TX} y={660} text="同僚の端末" color={colors.muted} font={30} />
              <TreeRow x={TX} y={690} depth={0} name=".claude/" dir />
              <TreeRow x={TX} y={740} depth={1} name="settings.json" fill={colors.violet} />
              <Check x={TX + 40 + 44 + widthOf("settings.json", 28) + 50} y={765} r={20} />
            </g>
          ),
        },
      ]}
    />
  );
}
