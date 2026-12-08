import { Appear } from "./shared";
import { Pill, colors } from "./parts";

export const items = [
  { id: "A", lines: ["Managed Agents に、", "自社の基盤のサンドボックスを使う"] },
  {
    id: "B",
    lines: ["Managed Agents の既定の", "クラウド環境で、ツールの説明に", "「社内で実行」と書く"],
  },
  { id: "C", lines: ["Agent SDK で、ループもツールも", "自社のサーバーで運用する"] },
];

const conditions = [
  ["夜間に集計し、", "画面を閉じても続ける"],
  ["ループの運用は任せ、", "ツールは社内で動かす"],
];

/** 問題と答えで共通の左側。x=120..880。 */
export function CaseView({
  first = 1,
  second = 1,
  loop = 0,
  tool = 0,
}: {
  first?: number;
  second?: number;
  loop?: number;
  tool?: number;
}) {
  return (
    <g>
      <text x={500} y={300} textAnchor="middle" fontSize={32} fill={colors.ink} opacity={first}>
        返品の夜間の集計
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
        text="ループ: Anthropic"
        color={colors.anthropic}
        solid
        font={30}
        amount={loop}
      />
      <Pill x={700} y={780} text="ツール: 自社" color={colors.own} solid font={30} amount={tool} />
    </g>
  );
}
