import { Chip, colors, type Option } from "./kit";

/** 確認の問題と答えで共通の、左側の状況。x=100..1200。 */
export function CaseView({ amounts = [1, 1, 1] }: { amounts?: readonly number[] }) {
  return (
    <g>
      <Chip
        x={650}
        y={320}
        lines={["モデル・effort・文章量は変えない"]}
        fill={colors.gray}
        color={colors.ink}
        w={720}
        amount={amounts[0]}
      />
      <Chip
        x={650}
        y={470}
        lines={["最初の文字を、早く読ませたい"]}
        fill={colors.first}
        w={720}
        amount={amounts[1]}
      />
      <Chip
        x={650}
        y={680}
        lines={["見直す点は？"]}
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
  { id: "A", lines: ["モデルを、速いものに", "替える"] },
  { id: "B", lines: ["ストリーミングで、届いた分", "から表示する"] },
  { id: "C", lines: ["max_tokens を小さくして", "出力を切る"] },
];
