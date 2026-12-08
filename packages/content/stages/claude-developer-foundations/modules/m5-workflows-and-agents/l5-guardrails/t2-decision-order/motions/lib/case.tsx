import { Appear } from "./shared";
import { Chip, colors, MONO } from "./parts";

const rows = [
  { text: "Edit  注文メモ", tag: "呼び出し", color: colors.call },
  { text: "フック", tag: "許可", color: colors.ok },
  { text: "拒否ルール", tag: "一致", color: colors.deny },
  { text: "権限モード  acceptEdits", tag: "設定", color: colors.hook },
];

/** 確認の問題と答えで共通の、左側の状況。x=110..1120。 */
export function CaseView({ amounts = [1, 1, 1, 1] }: { amounts?: readonly number[] }) {
  return (
    <g>
      {rows.map((row, i) => (
        <Appear key={row.text} y={260 + i * 150} amount={amounts[i]}>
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
          <text
            x={140}
            y={12}
            fontFamily={i === 1 || i === 2 ? undefined : MONO}
            fontSize={32}
            fill={colors.ink}
          >
            {row.text}
          </text>
          <Chip x={1000} y={0} text={row.tag} color={row.color} solid font={26} />
        </Appear>
      ))}
    </g>
  );
}
