import { Chip, colors, type Option } from "./kit";

/** 確認の問題と答えで共通の、左側の状況。x=100..1200。 */
export function CaseView({
  amounts = [1, 1, 1, 1],
  focus = 0,
}: {
  amounts?: readonly number[];
  focus?: number;
}) {
  return (
    <g>
      <Chip
        x={650}
        y={290}
        lines={["返品規約の資料つきの問い合わせ"]}
        fill={colors.input}
        w={720}
        amount={amounts[0]}
      />
      <Chip
        x={650}
        y={440}
        lines={["新しいモデルに替えて送る予定"]}
        fill={colors.count}
        w={720}
        amount={amounts[1]}
        focus={focus}
      />
      <Chip
        x={650}
        y={590}
        lines={["前のモデルで数えた値がある"]}
        fill={colors.gray}
        color={colors.ink}
        w={720}
        amount={amounts[2]}
      />
      <Chip
        x={650}
        y={760}
        lines={["費用の見積もりに使う数は？"]}
        fill="white"
        color={colors.ink}
        stroke={colors.accent}
        w={720}
        amount={amounts[3]}
      />
    </g>
  );
}

export const OPTIONS: readonly Option[] = [
  { id: "A", lines: ["前のモデルで数えた値を、", "そのまま使う"] },
  { id: "B", lines: ["新しいモデルの ID で、", "数え直した値を使う"] },
  { id: "C", lines: ["数えずに、送ってから", "請求を見て確かめる"] },
];
