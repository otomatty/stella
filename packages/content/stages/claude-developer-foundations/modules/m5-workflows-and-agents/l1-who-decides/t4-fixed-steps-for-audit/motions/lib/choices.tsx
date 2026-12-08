import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import { colors } from "./parts";
import { Appear } from "./shared";

export type Choice = { id: string; lines: readonly string[] };

// x=1240..1840。○・✕ は x=1790..1830。1 つの選択肢は 3 行 (全角 17 字) まで。
export function Choices({
  items,
  amounts = [1, 1, 1],
  correct = 0,
  answer = 0,
  rejects = [0, 0, 0],
}: {
  items: readonly Choice[];
  amounts?: readonly number[];
  correct?: number;
  answer?: number;
  rejects?: readonly number[];
}) {
  return (
    <g>
      {items.map((choice, i) => (
        <Appear key={choice.id} x={1540} y={350 + i * 205} amount={amounts[i]}>
          <g opacity={i === correct ? 1 : 1 - (rejects[i] ?? 0) * 0.6}>
            <rect x={-300} y={-86} width={600} height={172} rx={18} fill={colors.gray} />
            <circle cx={-256} r={25} fill={colors.claude} />
            <text x={-256} y={10} textAnchor="middle" fontSize={30} fontWeight={600} fill="white">
              {choice.id}
            </text>
            {choice.lines.map((line, row) => (
              <text
                key={line}
                x={-212}
                y={10 + (row - (choice.lines.length - 1) / 2) * 40}
                fontSize={27}
                fill={colors.ink}
              >
                {line}
              </text>
            ))}
          </g>
          {i === correct ? (
            <Appear x={272} amount={answer}>
              <circle r={20} fill="none" stroke={GREEN} strokeWidth={5} />
            </Appear>
          ) : (
            <Appear x={272} amount={rejects[i] ?? 0}>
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
