import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import { colors } from "./parts";
import { Appear } from "./shared";

export type Choice = { id: string; lines: readonly string[] };

// 選択肢は x=1240..1840。本文は全角 15 字まで。
export function Choices({
  choices,
  amounts,
  answer = 0,
  correct = 0,
  rejects = [],
}: {
  choices: readonly Choice[];
  amounts: readonly number[];
  /** 正解の選択肢の番号 (0 始まり) */
  correct?: number;
  /** 正解の○が出る量 */
  answer?: number;
  /** 選択肢ごとの✕が出る量 (正解の番号は無視) */
  rejects?: readonly number[];
}) {
  return (
    <g>
      {choices.map((choice, i) => {
        const reject = i === correct ? 0 : (rejects[i] ?? 0);
        return (
          <Appear key={choice.id} x={1540} y={340 + i * 215} amount={amounts[i] ?? 1}>
            <g opacity={1 - reject * 0.5}>
              <rect x={-300} y={-86} width={600} height={172} rx={18} fill={colors.gray} />
              <circle cx={-252} r={25} fill={colors.muted} />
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
            {i === correct ? (
              <Appear x={270} amount={answer}>
                <circle r={20} fill="none" stroke={GREEN} strokeWidth={5} />
              </Appear>
            ) : (
              <Appear x={270} amount={reject}>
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
        );
      })}
    </g>
  );
}
