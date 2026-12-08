// 文と動きの対応 (左に共有の settings.json、右に入れ先の図)
// 0 「フックの登録を、.claude の settings.json に移します。」左に中身。右の図で settings.json (紫) をピンクの枠で囲む。
// 1 「スクリプトも、同じリポジトリに入れます。」スクリプトの行 (紫) をピンクの枠で囲む。
// 2 「どちらも Git に入るので、CI が取得するファイルにも入ります。」「Git に入る」の札、CI の札と緑の○。
// 3 「チーム全員の端末にも、同じ設定と同じスクリプトが届きます。」チームの端末の札と緑の○。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Check, Chip, Label, TREE_ROW, TreeRow } from "./lib/parts";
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
const TX = 1000;
const TY = 380;
const ROWS = [
  { d: 0, n: "order-support/", dir: true },
  { d: 1, n: ".claude/", dir: true },
  { d: 2, n: "settings.json", f: colors.violet },
  { d: 1, n: "scripts/", dir: true },
  { d: 2, n: "check-order-format.sh", f: colors.violet },
] as const;
const ring = (i: number, d: number, n: string) =>
  [TX + 40 * d + 34 - 6, TY + i * TREE_ROW + 5, widthOf(n, 28) + 20 + 12, 40] as const;

const GIT = "Git に入る";
const CI = "CI が取得する";
const TEAM = "チームの端末";
const Y0 = TY + 5 * TREE_ROW;
const CW = (t: string) => widthOf(t, 26) + 40;
const CX = (t: string) => TX + 10 + CW(t) / 2;

export default function MoveToShared({ beats }: MotionProps) {
  const time = useSeconds();
  return (
    <Board
      beats={beats}
      items={[
        {
          show: 0,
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
                width={900}
                time={time}
                lit={[
                  { at: beats[0].start, lines: [1, 2, 3, 4, 5, 6] },
                  { at: beats[1].start, lines: [4] },
                  { at: beats[2].start, lines: [] },
                ]}
              />
            </g>
          ),
        },
        ...ROWS.map((r, i) => ({
          show: 0,
          delay: i * 0.08,
          ring:
            i === 2
              ? { box: ring(2, 2, "settings.json"), from: 0, to: 1 }
              : i === 4
                ? { box: ring(4, 2, "check-order-format.sh"), from: 1, to: 2 }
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
          show: 2,
          children: (
            <g>
              <Chip x={CX(GIT)} y={Y0 + 60} text="Git に入る" fill={colors.green} font={26} />
              <Chip
                x={CX(CI)}
                y={Y0 + 135}
                text="CI が取得する"
                fill="white"
                color={colors.ink}
                stroke={colors.gray}
                font={26}
              />
              <Check x={CX(CI) + CW(CI) / 2 + 30} y={Y0 + 135} r={20} />
            </g>
          ),
        },
        {
          show: 3,
          children: (
            <g>
              <Chip
                x={CX(TEAM)}
                y={Y0 + 210}
                text="チームの端末"
                fill="white"
                color={colors.ink}
                stroke={colors.gray}
                font={26}
              />
              <Check x={CX(TEAM) + CW(TEAM) / 2 + 30} y={Y0 + 210} r={20} />
            </g>
          ),
        },
      ]}
    />
  );
}
