import { colors, Cross, Line } from "./parts";
import { HistoryCard, Reply, Slip, SubBox } from "./agents";
import { Appear } from "./shared";

export const callCode = [
  "{",
  '  name: "Agent",',
  "  input: {",
  '    subagent_type: "letter-writer",',
  '    prompt: "返品の案内文を書いてください。",',
  "  },",
  "}",
];

/** 親の会話 → サブエージェントの図。x=1090..1870。 */
export function CallView({
  cards = 1,
  slip = 0,
  slipLines = ["返品の案内文を", "書いてください。"] as readonly [string, string],
  block = 0,
  frame = 0,
  reply = 0,
  replyText = "",
  replyCross = 0,
  replyOk = 0,
  report = 0,
}: {
  cards?: number;
  slip?: number;
  slipLines?: readonly [string, string];
  block?: number;
  frame?: number;
  reply?: number;
  replyText?: string;
  replyCross?: number;
  replyOk?: number;
  report?: number;
}) {
  return (
    <g>
      <text
        x={1270}
        y={215}
        textAnchor="middle"
        fontSize={28}
        fontWeight={700}
        fill={colors.claude}
        opacity={cards}
      >
        親の会話
      </text>
      <HistoryCard
        x={1270}
        y={290}
        w={360}
        text="O-42 を返品したい"
        amount={cards}
        opacity={1 - block * 0.55}
      />
      <HistoryCard
        x={1270}
        y={380}
        w={360}
        text="返金は元のカードへ"
        amount={cards}
        opacity={1 - block * 0.55}
      />
      <Slip x={1650} y={335} lines={slipLines} amount={slip} />
      <Line from={{ x: 1650, y: 395 }} to={{ x: 1650, y: 610 }} color={colors.app} draw={slip} />
      <Line from={{ x: 1270, y: 440 }} to={{ x: 1270, y: 610 }} color={colors.faint} draw={block} />
      <Cross x={1270} y={525} amount={block} />
      <SubBox x={1090} y={620} w={780} h={260} title="letter-writer" amount={cards} frame={frame} />
      <Reply x={1480} y={780} w={620} text={replyText} amount={reply} />
      <Cross x={1835} y={780} amount={replyCross} />
      <Appear x={1835} y={780} amount={replyOk}>
        <circle r={20} fill="none" stroke="#16A34A" strokeWidth={5} />
      </Appear>
      <Line from={{ x: 1840, y: 610 }} to={{ x: 1840, y: 300 }} color={colors.sdk} draw={report} />
      <Appear x={1840} y={260} amount={report}>
        <text textAnchor="middle" fontSize={26} fontWeight={700} fill={colors.sdk}>
          報告
        </text>
      </Appear>
    </g>
  );
}
