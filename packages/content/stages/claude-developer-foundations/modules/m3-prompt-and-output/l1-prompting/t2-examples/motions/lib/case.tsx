import { Card, colors, type El } from "./kit";

export const caseEls = (): El[] => [
  {
    at: 0,
    x: 480,
    y: 360,
    node: (
      <Card
        w={760}
        h={170}
        title="いまの指示"
        color={colors.violet}
        size={34}
        lines={["問い合わせを、注文番号と", "用件の一行にする。"]}
      />
    ),
  },
  {
    at: 0,
    x: 480,
    y: 660,
    node: (
      <Card
        w={760}
        h={130}
        title="返ってくる要約"
        color={colors.blue}
        size={34}
        lines={["書き方が毎回少しずつ違う"]}
      />
    ),
  },
];
export const choiceLines = [
  ["返品の例を二十個、", "同じ形で並べる"],
  ["返品・変更・再発行など、", "種類の違う例を三〜五個"],
  ["例を一つだけ、", "指示の文の中に混ぜる"],
];
