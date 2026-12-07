import type { Choice } from "./quiz-kit";
import { colors } from "./parts";
import { Appear } from "./shared";

export const choices: readonly Choice[] = [
  { id: "A", lines: ["ストリーミングで送り、", "画面に出し続ける"] },
  { id: "B", lines: ["バッチでまとめて送り、", "あとで結果を受け取る"] },
  { id: "C", lines: ["バッチの中に", "stream: true を書く"] },
];

/** 左半分。運用チームの依頼。`lines` は各行の出る量、`frame` はピンクの枠。 */
export function Request({ lines, frame = 0 }: { lines: readonly number[]; frame?: number }) {
  const rows = [
    "毎晩 23 時に、その日の",
    "問い合わせ 3,000 件を分類します。",
    "結果は、翌朝 9 時までに",
    "使えれば十分です。",
  ];
  return (
    <g>
      <text x={100} y={250} fontSize={30} fill={colors.ink}>
        運用チームの依頼
      </text>
      <rect x={100} y={280} width={900} height={420} rx={22} fill={colors.gray} />
      {[0, 1].map((group) => (
        <Appear key={group} x={0} y={0} amount={lines[group] ?? 1}>
          {rows.slice(group * 2, group * 2 + 2).map((row, i) => (
            <text
              key={row}
              x={150}
              y={380 + group * 170 + i * 62}
              fontSize={42}
              fontWeight={600}
              fill={colors.ink}
            >
              {row}
            </text>
          ))}
        </Appear>
      ))}
      <rect
        x={92}
        y={272}
        width={916}
        height={436}
        rx={28}
        fill="none"
        stroke={colors.accent}
        strokeWidth={5}
        opacity={frame}
      />
    </g>
  );
}
