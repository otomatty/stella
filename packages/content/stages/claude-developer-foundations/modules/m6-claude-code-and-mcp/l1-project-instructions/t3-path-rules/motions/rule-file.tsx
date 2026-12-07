// 文と動きの対応 (左にルールファイルの中身、右にフォルダー図)
// 0 「約束は、別のファイルに書いて、ルールのフォルダーに置きます。」フォルダー図とルールファイルの枠が出る。inventory-tests.md の行 (紫の札) をピンクの枠で囲む。
// 1 「ファイルの先頭に、paths という欄を書きます。」2 行目を明るくする。
// 2 「ここに、約束を効かせたいファイルのパスを書きます。」3 行目を明るくする。
// 3 「この指定は、在庫のテストのファイルすべてに当たります。」stock.test.ts の行 (青の札) をピンクの枠で囲む。
// 4 「本文には、約束そのものを書きます。」5 行目を明るくする。
// (5 「このように、パスで絞る約束のファイルを、ルールファイルと呼びます。」term の文。部品の文には入らない)
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Label, TREE_ROW, TreeRow } from "./lib/parts";
import { Board, colors, useSeconds, widthOf } from "./lib/shared";

const LINES = [
  "---",
  "paths:",
  '  - "tests/inventory/**/*.test.ts"',
  "---",
  "- 在庫が 0 件の例を含める",
];
const ROWS = [
  { d: 0, n: "order-support/", dir: true },
  { d: 1, n: ".claude/", dir: true },
  { d: 2, n: "rules/", dir: true },
  { d: 3, n: "inventory-tests.md", f: colors.violet },
  { d: 1, n: "tests/", dir: true },
  { d: 2, n: "inventory/", dir: true },
  { d: 3, n: "stock.test.ts", f: colors.blue },
] as const;
const TX = 1130;
const TY = 330;
const box = (i: number) =>
  [TX + ROWS[i].d * 40 + 34, TY + i * TREE_ROW + 5, widthOf(ROWS[i].n, 28) + 20, 40] as const;

export default function RuleFile({ beats }: MotionProps) {
  const time = useSeconds();
  return (
    <Board
      beats={beats}
      items={[
        ...ROWS.map((r, i) => ({
          show: 0,
          delay: i * 0.08,
          ring:
            i === 3
              ? { box: box(3), from: 0, to: 1 }
              : i === 6
                ? { box: box(6), from: 3, to: 4 }
                : undefined,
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
          show: 0,
          delay: 0.3,
          children: (
            <g>
              <Label
                x={64}
                y={314}
                text=".claude/rules/inventory-tests.md"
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
                lit={[
                  { at: beats[1].start, lines: [1] },
                  { at: beats[2].start, lines: [2] },
                  { at: beats[3].start, lines: [2] },
                  { at: beats[4].start, lines: [4] },
                ]}
              />
            </g>
          ),
        },
      ]}
    />
  );
}
