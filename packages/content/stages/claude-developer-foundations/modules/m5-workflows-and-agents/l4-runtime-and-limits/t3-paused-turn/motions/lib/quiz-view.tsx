import { colors, Pill } from "./parts";
import { Appear } from "./shared";

export const items = [
  { id: "A", lines: ["応答をそのまま assistant に", "足し、同じ tools で", "送り直す"] },
  { id: "B", lines: ["応答の要点を user の発言に", "書き直し、tools を外して", "送り直す"] },
  { id: "C", lines: ["応答を完了とみなし、", "そのままお客様に返す"] },
];

const conditions = [
  ["検索の応答が、", "pause_turn で返った"],
  ["結論はまだ無く、", "答えを出せていない"],
];

/** 問題と答えで共通の左側。x=120..880。 */
export function CaseView({
  first = 1,
  second = 1,
  content = 0,
  tools = 0,
}: {
  first?: number;
  second?: number;
  content?: number;
  tools?: number;
}) {
  return (
    <g>
      <text x={500} y={300} textAnchor="middle" fontSize={32} fill={colors.ink} opacity={first}>
        取り寄せの検索
      </text>
      {conditions.map((lines, i) => (
        <Appear key={lines[0]} x={120} y={340 + i * 180} amount={i === 0 ? first : second}>
          <rect
            width={760}
            height={150}
            rx={18}
            fill="white"
            stroke={colors.gray}
            strokeWidth={5}
          />
          {lines.map((line, row) => (
            <text
              key={line}
              x={36}
              y={62 + row * 46}
              fontSize={34}
              fontWeight={600}
              fill={colors.ink}
            >
              {line}
            </text>
          ))}
        </Appear>
      ))}
      <Pill
        x={330}
        y={780}
        text="足す: そのまま"
        color={colors.assistant}
        solid
        font={30}
        amount={content}
      />
      <Pill x={700} y={780} text="tools: 同じ" color={colors.user} solid font={30} amount={tools} />
    </g>
  );
}
