import { Card, colors, type El } from "./kit";

export const caseEls = (at = 0): El[] => [
  {
    at,
    x: 480,
    y: 330,
    node: (
      <Card
        w={760}
        h={130}
        title="共通のルール"
        color={colors.violet}
        size={34}
        lines={["返品は到着後七日以内に受け付ける"]}
      />
    ),
  },
  {
    at,
    x: 480,
    y: 580,
    node: (
      <Card
        w={760}
        h={130}
        title="今回の注文メモ"
        color={colors.blue}
        size={34}
        lines={["特装本は到着後十四日以内"]}
      />
    ),
  },
  {
    at,
    x: 480,
    y: 830,
    node: (
      <Card
        w={760}
        h={110}
        title="今回の質問"
        color={colors.ink}
        size={34}
        lines={["返品はいつまでですか"]}
      />
    ),
  },
];
export const choiceLines = [
  ["ルールは system、", "メモと質問は user に置く"],
  ["ルールとメモは system、", "質問だけ user に置く"],
  ["メモは system、", "ルールと質問は user に置く"],
];
