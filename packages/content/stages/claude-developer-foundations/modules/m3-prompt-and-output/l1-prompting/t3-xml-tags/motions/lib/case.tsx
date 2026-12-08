import { Card, colors, type El } from "./kit";

export const caseEls = (): El[] => [
  {
    at: 0,
    x: 480,
    y: 280,
    node: (
      <Card
        w={760}
        h={110}
        title="規約"
        color={colors.blue}
        size={32}
        lines={["返品する場合は、次の手順で申請を。"]}
      />
    ),
  },
  {
    at: 1,
    x: 480,
    y: 500,
    node: (
      <Card
        w={760}
        h={110}
        title="依頼"
        color={colors.violet}
        size={32}
        lines={["規約から返送期限を答える。"]}
      />
    ),
  },
  {
    at: 0,
    x: 480,
    y: 720,
    node: (
      <Card
        w={760}
        h={110}
        title="回答の見本"
        color={colors.amber}
        size={32}
        lines={["返送期限は七日です。"]}
      />
    ),
  },
];
export const choiceLines = [
  ["規約・依頼・見本を、", "一つの段落にまとめる"],
  ["規約・依頼・見本を、", "それぞれのタグで包む"],
  ["規約だけを document で包み、", "あとは続けて書く"],
];
