import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import { colors } from "./parts";
import { Appear } from "./shared";

export const OPTIONS = [
  { id: "A", lines: ["通常入力を、さらに", "キャッシュできないか", "調べる"] },
  { id: "B", lines: ["出力の長さを見直し、", "費用と正しさを", "測る"] },
  { id: "C", lines: ["費用がいちばん小さい", "読み込みを、", "さらに減らす"] },
] as const;

const ANSWER = 1;

// 札の幅は 1230..1850 (中心 1540)。本文は x=1326 から 400px 以内。○・✕ は x=1795 を中心に置く。
export function Choices({
  amounts = [1, 1, 1],
  answer = 0,
  reject = [0, 0, 0],
}: {
  amounts?: readonly number[];
  answer?: number;
  reject?: readonly number[];
}) {
  return (
    <g>
      {OPTIONS.map((option, i) => (
        <Appear key={option.id} x={1540} y={340 + i * 215} amount={amounts[i]}>
          <g opacity={i === ANSWER ? 1 : 1 - reject[i] * 0.4}>
            <rect x={-310} y={-85} width={620} height={170} rx={18} fill={colors.gray} />
            <circle cx={-260} r={25} fill={colors.input} />
            <text x={-260} y={10} textAnchor="middle" fontSize={30} fontWeight={600} fill="white">
              {option.id}
            </text>
            {option.lines.map((line, row) => (
              <text key={line} x={-214} y={10 + (row - 1) * 40} fontSize={26} fill={colors.ink}>
                {line}
              </text>
            ))}
          </g>
          {i === ANSWER ? (
            <Appear x={255} amount={answer}>
              <circle r={20} fill="none" stroke={GREEN} strokeWidth={5} />
            </Appear>
          ) : (
            <Appear x={255} amount={reject[i]}>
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
