// 文と動きの対応 (左に CLAUDE.md の中身、右にリポジトリのフォルダー図)
// 0 「リポジトリの直下に、約束を書くファイルを置きます。」フォルダー図が出て、CLAUDE.md の行が紫の札で出る。ピンクの枠。
// 1 「中には、毎回伝えたい約束を書きます。」ファイル名と中身の枠が出る (全行が明るい)。
// 2 「テストの走らせ方は、コマンドのまま書きます。」3 行目を明るくする。
// 3 「フォルダーの決まりも、置き場所まで書きます。」4 行目を明るくする。
// (4 「この約束のファイルを、CLAUDE.md と呼びます。」term の文。部品の文には入らない)
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Label, TREE_ROW, TreeRow } from "./lib/parts";
import { Board, colors, useSeconds, widthOf } from "./lib/shared";

const LINES = [
  "# 注文サポートの約束",
  "- インデントは 2 文字の空白",
  "- コミットの前に npm test を走らせる",
  "- API の処理は src/api/handlers/ に置く",
];
const TREE = [
  { d: 0, n: "order-support/", dir: true },
  { d: 1, n: "CLAUDE.md" },
  { d: 1, n: "src/", dir: true },
  { d: 1, n: "tests/", dir: true },
  { d: 1, n: "package.json" },
] as const;
const TX = 1200;
const TY = 330;

export default function Write({ beats }: MotionProps) {
  const time = useSeconds();
  return (
    <Board
      beats={beats}
      items={[
        ...TREE.map((r, i) => ({
          show: 0,
          delay: i * 0.1,
          ring:
            i === 1
              ? {
                  box: [TX + 40 + 34, TY + i * TREE_ROW + 5, widthOf(r.n, 28) + 20, 40] as const,
                  from: 0,
                  to: 1,
                }
              : undefined,
          children: (
            <TreeRow
              x={TX}
              y={TY + i * TREE_ROW}
              depth={r.d}
              name={r.n}
              dir={"dir" in r}
              fill={i === 1 ? colors.violet : undefined}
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
                text="CLAUDE.md"
                mono
                color={colors.violet}
                font={28}
                weight={700}
              />
              <CodePane
                lines={LINES}
                x={40}
                y={330}
                width={1000}
                time={time}
                lit={[
                  { at: beats[2].start, lines: [2] },
                  { at: beats[3].start, lines: [3] },
                ]}
              />
            </g>
          ),
        },
      ]}
    />
  );
}
