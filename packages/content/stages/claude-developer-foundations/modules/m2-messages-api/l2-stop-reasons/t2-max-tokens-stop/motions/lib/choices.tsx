import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import { colors, MONO } from "./parts";
import { Appear } from "./shared";

const choices = [
  { id: "A", lines: ["文字が返っているので、", "そのまま完了として出す"] },
  { id: "B", lines: ["途中までと分かる印を", "付けて出す"] },
  { id: "C", lines: ["文章が長ければ、", "完了として出す"] },
];

// x=1240..1840。本文は x=1332 から。○・✕ は x=1790..1830。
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
          <g opacity={i === 1 ? 1 : 1 - (i === 0 ? rejectA : rejectC) * 0.4}>
            <rect x={-300} y={-80} width={600} height={160} rx={18} fill={colors.gray} />
            <circle cx={-252} r={25} fill={colors.text} />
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

/** 応答の記録。x=790..1190。止まった理由だけを見せる。 */
export function ReasonRecord({ amount, focus = 0 }: { amount: number; focus?: number }) {
  const cx = 990;
  const cy = 520;
  return (
    <Appear x={cx} y={cy} amount={amount}>
      <rect
        x={-200}
        y={-100}
        width={400}
        height={200}
        rx={20}
        fill="white"
        stroke={colors.gray}
        strokeWidth={5}
      />
      <text x={-166} y={-38} fontFamily={MONO} fontSize={28} fontWeight={600} fill={colors.reason}>
        stop_reason
      </text>
      <rect x={-135} y={-6} width={270} height={64} rx={12} fill={colors.reason} />
      <text
        y={38}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize={28}
        fontWeight={600}
        fill="white"
      >
        max_tokens
      </text>
      <rect
        x={-141}
        y={-12}
        width={282}
        height={76}
        rx={16}
        fill="none"
        stroke={colors.accent}
        strokeWidth={5}
        opacity={focus}
      />
    </Appear>
  );
}
