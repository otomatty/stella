// 文と動きの対応 (左に CLAUDE.md の置き場所、右に読み込まれる順)
// 0 「見つかった CLAUDE.md は、広い範囲から順に読み込まれます。」4 つのパスが全部明るい。右に見出しと下向きの矢印。
// 1 「最初は、組織が配る CLAUDE.md です。」1 行目を明るくし、紫の札。
// 2 「次は、自分のホームにある CLAUDE.md です。」2 行目を明るくし、灰色の札。
// 3 「そして、プロジェクトの CLAUDE.md です。」3 行目を明るくし、青の札。
// 4 「最後に、自分用の CLAUDE.local.md が続きます。」4 行目を明るくし、灰色の札。
// 5 「後ろの約束が、前の約束を消す仕組みはありません。」札が 4 枚とも残る。青の札をピンクの枠で囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Chip, Label } from "./lib/parts";
import { Board, colors, widthOf, useSeconds } from "./lib/shared";

const LINES = ["組織が配る CLAUDE.md", "~/.claude/CLAUDE.md", "./CLAUDE.md", "./CLAUDE.local.md"];
const CHIPS = [
  { t: "組織の約束", c: colors.violet },
  { t: "ホームの約束", c: colors.muted },
  { t: "プロジェクトの約束", c: colors.blue },
  { t: "自分用の約束", c: colors.muted },
] as const;
const CX = 1480;
const cy = (i: number) => 400 + i * 100;

export default function Stack({ beats }: MotionProps) {
  const time = useSeconds();
  return (
    <Board
      beats={beats}
      items={[
        {
          show: -1,
          children: (
            <CodePane
              lines={LINES}
              x={40}
              y={380}
              width={1000}
              time={time}
              lit={[
                { at: beats[1].start, lines: [0] },
                { at: beats[2].start, lines: [1] },
                { at: beats[3].start, lines: [2] },
                { at: beats[4].start, lines: [3] },
                { at: beats[5].start, lines: [0, 1, 2, 3] },
              ]}
            />
          ),
        },
        {
          show: 0,
          children: (
            <g>
              <Label
                x={CX}
                y={310}
                text="読み込まれる順"
                anchor="middle"
                color={colors.muted}
                font={30}
              />
              <Arrow from={[1790, 360]} to={[1790, 720]} />
            </g>
          ),
        },
        ...CHIPS.map((c, i) => ({
          show: i + 1,
          ring:
            i === 2
              ? {
                  box: [
                    CX - (widthOf(c.t, 26) + 40) / 2,
                    cy(i) - 25,
                    widthOf(c.t, 26) + 40,
                    50,
                  ] as const,
                  from: 5,
                  r: 25,
                }
              : undefined,
          children: <Chip x={CX} y={cy(i)} text={c.t} fill={c.c} font={26} />,
        })),
      ]}
    />
  );
}
