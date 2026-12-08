// 文と動きの対応 (左に端末の設定ファイル、右に端末と CI が持つファイルの図)
// 0 「CI は、リポジトリを取得してから処理を始めます。」右に CI が取得したフォルダー図。
// 1 「Git に入れていないファイルは、取得したものに含まれません。」端末の図に「Git に入れていない」の札。
// 2 「フックの登録は、端末の settings.local.json にありました。」左に中身。settings.local.json の行をピンクの枠で囲む。
// 3 「フックが動かすスクリプトも、端末にしかありません。」スクリプトの行をピンクの枠で囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, Label, TREE_ROW, TreeRow } from "./lib/parts";
import { Board, colors, useSeconds, widthOf } from "./lib/shared";

const LINES = [
  "{",
  '  "hooks": { "PreToolUse": [{',
  '    "matcher": "Edit|Write",',
  '    "hooks": [{ "type": "command",',
  '    "command": "scripts/check-order-format.sh"',
  "    }]",
  "  }] }",
  "}",
];
const AX = 1000;
const BX = 1560;
const TY = 400;
const A = [
  { d: 0, n: "order-support/", dir: true },
  { d: 1, n: ".claude/", dir: true },
  { d: 2, n: "settings.local.json", f: colors.violet },
  { d: 1, n: "scripts/", dir: true },
  { d: 2, n: "check-order-format.sh", f: colors.violet },
] as const;
const B = [
  { d: 0, n: "order-support/", dir: true },
  { d: 1, n: "src/", dir: true },
  { d: 1, n: "package.json" },
] as const;
const ring = (i: number, d: number, n: string) =>
  [AX + 40 * d + 34 - 6, TY + i * TREE_ROW + 5, widthOf(n, 28) + 20 + 12, 40] as const;

export default function WhatCiGets({ beats }: MotionProps) {
  const time = useSeconds();
  return (
    <Board
      beats={beats}
      items={[
        {
          show: 0,
          children: (
            <g>
              <Label x={BX} y={TY - 50} text="CI が取得したもの" color={colors.muted} font={28} />
              {B.map((r, i) => (
                <TreeRow
                  key={r.n}
                  x={BX}
                  y={TY + i * TREE_ROW}
                  depth={r.d}
                  name={r.n}
                  dir={"dir" in r}
                />
              ))}
            </g>
          ),
        },
        {
          show: 1,
          children: (
            <g>
              <Label x={AX} y={TY - 50} text="自分の端末" color={colors.muted} font={28} />
              {A.map((r, i) => (
                <TreeRow
                  key={r.n}
                  x={AX}
                  y={TY + i * TREE_ROW}
                  depth={r.d}
                  name={r.n}
                  dir={"dir" in r}
                  fill={"f" in r ? r.f : undefined}
                />
              ))}
              <Chip
                x={AX + 230}
                y={TY + 5 * TREE_ROW + 50}
                text="Git に入れていない"
                fill={colors.muted}
                font={26}
              />
            </g>
          ),
        },
        {
          show: 2,
          ring: { box: ring(2, 2, "settings.local.json"), from: 2, to: 3 },
          children: (
            <g>
              <Label
                x={64}
                y={314}
                text=".claude/settings.local.json"
                mono
                color={colors.violet}
                font={26}
                weight={700}
              />
              <CodePane
                lines={LINES}
                x={40}
                y={330}
                width={900}
                time={time}
                lit={[
                  { at: beats[2].start, lines: [1, 2, 3, 4, 5, 6] },
                  { at: beats[3].start, lines: [4] },
                ]}
              />
            </g>
          ),
        },
        { show: 3, ring: { box: ring(4, 2, "check-order-format.sh"), from: 3 }, children: <g /> },
      ]}
    />
  );
}
