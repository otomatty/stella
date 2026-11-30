import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import { colors } from "./objects";
import { Appear } from "./shared";

const choices = [
  { id: "A", lines: ["役割を、毎回の利用者の", "発言の先頭につなぐ"] },
  { id: "B", lines: ["役割を system に書き、", "messages は発言だけにする"] },
  { id: "C", lines: ["役割を、assistant の", "発言として messages の", "先頭に置く"] },
];

// x=1240..1840。本文は x=1332..1772、○・✕ は x=1787.5..1832.5。
export function Choices({
  amounts = [1, 1, 1],
  answer = 0,
  rejectA = 0,
  rejectC = 0,
}: {
  amounts?: readonly number[];
  answer?: number;
  rejectA?: number;
  rejectC?: number;
}) {
  return (
    <g>
      {choices.map((choice, i) => (
        <Appear key={choice.id} x={1540} y={350 + i * 205} amount={amounts[i]}>
          <g opacity={i === 1 ? 1 : 1 - answer * 0.4}>
            <rect x={-300} y={-80} width={600} height={160} rx={18} fill={colors.gray} />
            <circle cx={-252} r={25} fill={colors.assistant} />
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
          {i === 1 ? (
            <Appear x={270} amount={answer}>
              <circle r={20} fill="none" stroke={GREEN} strokeWidth={5} />
            </Appear>
          ) : (
            <Appear x={270} amount={i === 0 ? rejectA : rejectC}>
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
