import { colors, GREEN, RED } from "./parts";
import { Appear } from "./shared";

export const CHOICES = [
  { id: "A", lines: ["設定の model を opus のまま、", "評価の件数を増やす"] },
  { id: "B", lines: ["起動時の --model に、", "先月の ID を渡す"] },
  { id: "C", lines: ["設定の model だけを、", "先月の ID に書き換える"] },
];

// x=1240..1840。本文は x=1332 から。○・✕ は x=1790..1830。
export function Choices({
  amounts = [1, 1, 1],
  answer = 0,
  marks = [0, 0, 0],
}: {
  amounts?: readonly number[];
  answer?: number;
  marks?: readonly number[];
}) {
  return (
    <g>
      {CHOICES.map((choice, i) => (
        <Appear key={choice.id} x={1540} y={330 + i * 205} amount={amounts[i]}>
          <g opacity={i === 1 ? 1 : 1 - marks[i] * 0.4}>
            <rect x={-300} y={-80} width={600} height={160} rx={18} fill={colors.gray} />
            <circle cx={-252} r={25} fill={colors.alias} />
            <text x={-252} y={10} textAnchor="middle" fontSize={30} fontWeight={600} fill="white">
              {choice.id}
            </text>
            {choice.lines.map((line, row) => (
              <text key={line} x={-208} y={10 + (row - 0.5) * 42} fontSize={28} fill={colors.ink}>
                {line}
              </text>
            ))}
          </g>
          {i === 1 ? (
            <Appear x={270} amount={answer}>
              <circle r={20} fill="none" stroke={GREEN} strokeWidth={5} />
            </Appear>
          ) : (
            <Appear x={270} amount={marks[i]}>
              <path
                d="M -16 -16 L 16 16 M 16 -16 L -16 16"
                fill="none"
                stroke={RED}
                strokeWidth={5}
                strokeLinecap="round"
              />
            </Appear>
          )}
        </Appear>
      ))}
    </g>
  );
}
