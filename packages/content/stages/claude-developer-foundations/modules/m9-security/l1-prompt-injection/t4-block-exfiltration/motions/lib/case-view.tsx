import { Box, Chip, colors, MONO } from "./ui";

/** 確認の問題と答えで共通の、左側の状況の図。x=60..940。 */
export function CaseView({ amount = 1, record = 1 }: { amount?: number; record?: number }) {
  return (
    <g>
      <Box
        x={500}
        y={560}
        w={860}
        h={220}
        label="中継の共有の許可リスト"
        color={colors.claude}
        amount={amount}
      >
        <text x={-380} y={-20} fontFamily={MONO} fontSize={30} fill={colors.ink}>
          docs.example.com
        </text>
        <text x={-380} y={50} fontFamily={MONO} fontSize={30} fill={colors.ink}>
          example.com
        </text>
        <text x={90} y={-20} fontSize={26} fill={colors.ink}>
          要約が使う
        </text>
        <text x={90} y={50} fontSize={26} fill={colors.ink}>
          出荷確認が使う
        </text>
      </Box>
      <Chip
        x={500}
        y={820}
        text="記録: 要約から example.com へ、許可"
        color={colors.red}
        font={26}
        amount={record}
      />
    </g>
  );
}
