import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import { colors } from "./parts";
import { Appear } from "./shared";

const choices = [
  { id: "A", lines: ["subtype を確かめ、success", "のときだけ result を表示する"] },
  { id: "B", lines: ["result が空なら、同じ", "query をもう一度呼ぶ"] },
  { id: "C", lines: ["ツールの実行を、アプリの", "ループで回し直す"] },
];

// x=1240..1840。○・✕ は x=1790..1830。
export function Choices({
  amounts = [1, 1, 1],
  answer = 0,
  rejectB = 0,
  rejectC = 0,
}: {
  amounts?: readonly number[];
  answer?: number;
  rejectB?: number;
  rejectC?: number;
}) {
  return (
    <g>
      {choices.map((choice, i) => (
        <Appear key={choice.id} x={1540} y={350 + i * 205} amount={amounts[i]}>
          <g opacity={i === 0 ? 1 : 1 - (i === 1 ? rejectB : rejectC) * 0.6}>
            <rect x={-300} y={-80} width={600} height={160} rx={18} fill={colors.gray} />
            <circle cx={-252} r={25} fill={colors.claude} />
            <text x={-252} y={10} textAnchor="middle" fontSize={30} fontWeight={600} fill="white">
              {choice.id}
            </text>
            {choice.lines.map((line, row) => (
              <text
                key={line}
                x={-208}
                y={10 + (row - (choice.lines.length - 1) / 2) * 42}
                fontSize={26}
                fill={colors.ink}
              >
                {line}
              </text>
            ))}
          </g>
          {i === 0 ? (
            <Appear x={270} amount={answer}>
              <circle r={20} fill="none" stroke={GREEN} strokeWidth={5} />
            </Appear>
          ) : (
            <Appear x={270} amount={i === 1 ? rejectB : rejectC}>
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
