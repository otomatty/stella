import { Appear } from "./shared";
import { Chip, colors, MONO } from "./parts";

const rows = [
  { text: "Read  注文メモ", tag: "実行", color: colors.call },
  { text: "Edit  注文メモ", tag: "実行", color: colors.deny },
  { text: "PostToolUse  記録", tag: "記録", color: colors.hook },
];

/** 確認の問題と答えで共通の、左側の実行の記録。x=100..1200。 */
export function CaseView({ amounts = [1, 1, 1] }: { amounts?: readonly number[] }) {
  return (
    <g>
      <text x={110} y={230} fontSize={32} fill={colors.ink} opacity={amounts[0]}>
        実行の記録
      </text>
      {rows.map((row, i) => (
        <Appear key={row.text} y={330 + i * 150} amount={amounts[i]}>
          <rect
            x={110}
            y={-46}
            width={1010}
            height={92}
            rx={14}
            fill="white"
            stroke={colors.gray}
            strokeWidth={4}
          />
          <text x={140} y={12} fontFamily={MONO} fontSize={32} fill={colors.ink}>
            {row.text}
          </text>
          <Chip x={1010} y={0} text={row.tag} color={row.color} solid font={26} />
        </Appear>
      ))}
    </g>
  );
}
