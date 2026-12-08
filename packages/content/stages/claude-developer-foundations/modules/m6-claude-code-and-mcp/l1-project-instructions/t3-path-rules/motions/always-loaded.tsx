// 文と動きの対応 (場面 → やりたいこと → 問い。左に CLAUDE.md、右に読み込まれている約束)
// 0 「商品説明文だけを直す作業を、Claude Code に頼んでいます。」右に「商品説明文を直す」の札。
// 1 「それでも、在庫テストの約束が、毎回読み込まれています。」左に CLAUDE.md の枠 (3 行目に紫の下線)。右に読み込まれている約束の札 2 枚 (青・紫)。紫の札をピンクの枠で囲む。
// 2 「この約束は、在庫のテストを触るときだけ使いたいと思います。」下に「在庫のテストを触るとき」の札と、紫の札へ向かう矢印。
// 3 「どこに置けば、読み込む場面を絞れるでしょうか。」紫の札の横に疑問の印。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Chip, Label, Question } from "./lib/parts";
import { Board, colors, useSeconds, widthOf } from "./lib/shared";

const LINES = [
  "# 注文サポートの約束",
  "- コミットの前に npm test を走らせる",
  "- 在庫のテストには、在庫が 0 件の例を含める",
];
const TEXT = "在庫テストの約束";
const W = widthOf(TEXT, 28) + 40;

export default function AlwaysLoaded({ beats }: MotionProps) {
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
                x={1480}
                y={330}
                text="いまの作業"
                anchor="middle"
                color={colors.muted}
                font={28}
              />
              <Chip x={1480} y={395} text="商品説明文を直す" fill={colors.muted} font={28} />
            </g>
          ),
        },
        {
          show: 1,
          children: (
            <g>
              <Label
                x={64}
                y={364}
                text="CLAUDE.md"
                mono
                color={colors.ink}
                font={28}
                weight={700}
              />
              <CodePane
                lines={LINES}
                x={40}
                y={380}
                width={1000}
                time={time}
                underlines={[
                  {
                    line: 2,
                    text: "在庫が 0 件の例を含める",
                    color: colors.violet,
                    from: beats[1].start,
                  },
                ]}
              />
              <Label
                x={1480}
                y={520}
                text="読み込まれている約束"
                anchor="middle"
                color={colors.muted}
                font={28}
              />
              <Chip x={1480} y={585} text="コミットの約束" fill={colors.blue} font={28} />
            </g>
          ),
        },
        {
          show: 1,
          delay: 0.3,
          ring: { box: [1480 - W / 2, 665 - 26, W, 52], from: 1, to: 2, r: 26 },
          children: <Chip x={1480} y={665} text={TEXT} fill={colors.violet} font={28} />,
        },
        {
          show: 2,
          children: (
            <g>
              <Chip
                x={1480}
                y={830}
                text="在庫のテストを触るとき"
                fill="white"
                color={colors.ink}
                stroke={colors.gray}
                font={28}
              />
              <Arrow from={[1480, 790]} to={[1480, 705]} color={colors.violet} />
            </g>
          ),
        },
        { show: 3, children: <Question x={1480 + W / 2 + 50} y={665} /> },
      ]}
    />
  );
}
