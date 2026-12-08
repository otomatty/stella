import { Card, colors, type El } from "./kit";

/** 確認の問題と答えで共通の、左側の状況。 */
export const caseEls = (at = 0): El[] => [
  {
    at,
    x: 480,
    y: 360,
    node: (
      <Card
        w={760}
        h={130}
        title="いまの指示"
        color={colors.violet}
        size={36}
        lines={["記号を減らして。"]}
      />
    ),
  },
  {
    at,
    x: 480,
    y: 640,
    node: (
      <Card
        w={760}
        h={130}
        title="返事の例"
        color={colors.blue}
        size={34}
        lines={["七日以内に※ご連絡を～お待ちします"]}
      />
    ),
  },
];
export const choiceLines = [
  ["記号を、できるだけ", "減らしてください。"],
  ["電話で読み上げるので、", "読めない記号は使わない。"],
  ["返事に「…」と「※」を", "使わないでください。"],
];
