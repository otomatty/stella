import { Chip, colors, type Option } from "./kit";

/** 確認の問題と答えで共通の、左側の状況。x=100..1200。 */
export function CaseView({ amounts = [1, 1, 1] }: { amounts?: readonly number[] }) {
  return (
    <g>
      <Chip
        x={650}
        y={320}
        lines={["注文サポートの返事の出力"]}
        fill={colors.answer}
        w={720}
        amount={amounts[0]}
      />
      <Chip
        x={650}
        y={470}
        lines={["考える過程も、出力に含める"]}
        fill={colors.think}
        w={720}
        amount={amounts[1]}
      />
      <Chip
        x={650}
        y={680}
        lines={["2000 トークンに抑える設定は？"]}
        fill="white"
        color={colors.ink}
        stroke={colors.accent}
        w={720}
        amount={amounts[2]}
      />
    </g>
  );
}

export const OPTIONS: readonly Option[] = [
  { id: "A", lines: ["effort を low にして、", "max_tokens は決めない"] },
  { id: "B", lines: ["max_tokens に 2000 を", "指定する"] },
  { id: "C", lines: ["thinking ブロックを表示しない", "設定にする"] },
];
