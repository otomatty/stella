import { Card, colors, type El } from "./kit";

export const caseEls = (): El[] => [
  {
    at: 0,
    x: 380,
    y: 290,
    node: (
      <Card
        w={560}
        h={130}
        title="通常本の規約"
        color={colors.blue}
        size={34}
        lines={["返品の規約 (長い)"]}
      />
    ),
  },
  {
    at: 0,
    x: 380,
    y: 520,
    node: (
      <Card
        w={560}
        h={130}
        title="特装本の規約"
        color={colors.blue}
        size={34}
        lines={["返品の規約 (長い)"]}
      />
    ),
  },
  {
    at: 1,
    x: 380,
    y: 750,
    node: (
      <Card
        w={560}
        h={130}
        title="質問"
        color={colors.violet}
        size={34}
        lines={["特装本の返送期限は?"]}
      />
    ),
  },
];
export const choiceLines = [
  ["質問、通常本の規約、", "特装本の規約の順に置く"],
  ["規約を document で包んで先頭に、", "質問を最後に書く"],
  ["規約を半分に分け、", "間に質問をはさむ"],
];
