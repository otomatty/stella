import { colors, Mark } from "./parts";
import { Appear } from "./shared";

export type Choice = { id: string; lines: readonly string[] };

// x=1240..1840。○・✕ は x=1790..1830。
export function Choices({
  choices,
  answerIndex = 0,
  amounts = [1, 1, 1],
  answer = 0,
  rejects = [0, 0, 0],
}: {
  choices: readonly Choice[];
  answerIndex?: number;
  amounts?: readonly number[];
  answer?: number;
  rejects?: readonly number[];
}) {
  return (
    <g>
      {choices.map((choice, i) => (
        <Appear key={choice.id} x={1540} y={350 + i * 205} amount={amounts[i] ?? 1}>
          <g opacity={i === answerIndex ? 1 : 1 - (rejects[i] ?? 0) * 0.6}>
            <rect x={-300} y={-80} width={600} height={160} rx={18} fill={colors.gray} />
            <circle cx={-252} r={25} fill={colors.system} />
            <text x={-252} y={10} textAnchor="middle" fontSize={30} fontWeight={600} fill="white">
              {choice.id}
            </text>
            {choice.lines.map((line, row) => (
              <text
                key={line}
                x={-208}
                y={10 + (row - (choice.lines.length - 1) / 2) * 42}
                fontSize={28}
                fill={colors.ink}
              >
                {line}
              </text>
            ))}
          </g>
          {i === answerIndex ? (
            <Mark x={270} ok amount={answer} size={20} />
          ) : (
            <Mark x={270} ok={false} amount={rejects[i] ?? 0} size={20} />
          )}
        </Appear>
      ))}
    </g>
  );
}
