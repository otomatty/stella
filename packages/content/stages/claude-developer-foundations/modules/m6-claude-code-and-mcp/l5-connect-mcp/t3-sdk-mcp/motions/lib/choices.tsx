import { colors } from "./parts";
import { Appear } from "./shared";

export const CHOICES_X = 1540;
const MARK_X = 270;

/** 3 つの選択肢。x=1240..1840。lines は 1 つにつき 3 行まで、1 行は全角 17 字ほどまで。 */
export function Choices({
  lines,
  amounts = [1, 1, 1],
  answer = 0,
  correct = 0,
  rejects = [0, 0, 0],
}: {
  lines: readonly (readonly string[])[];
  amounts?: readonly number[];
  /** 正解の選択肢の番号。 */
  correct?: number;
  /** 正解の ○ の出方。 */
  answer?: number;
  /** それ以外の選択肢の ✕ の出方 (正解の位置は使わない)。 */
  rejects?: readonly number[];
}) {
  const ids = ["A", "B", "C"];
  return (
    <g>
      {lines.map((rows, i) => (
        <Appear key={ids[i]} x={CHOICES_X} y={320 + i * 215} amount={amounts[i]}>
          <g opacity={i === correct ? 1 : 1 - rejects[i] * 0.6}>
            <rect x={-300} y={-90} width={600} height={180} rx={18} fill={colors.gray} />
            <circle cx={-252} r={25} fill={colors.server} />
            <text x={-252} y={10} textAnchor="middle" fontSize={30} fontWeight={600} fill="white">
              {ids[i]}
            </text>
            {rows.map((row, r) => (
              <text
                key={row}
                x={-208}
                y={10 + (r - (rows.length - 1) / 2) * 40}
                fontSize={26}
                fill={colors.ink}
              >
                {row}
              </text>
            ))}
          </g>
          {i === correct ? (
            <Appear x={MARK_X + 6} amount={answer}>
              <circle r={22} fill="none" stroke={colors.ok} strokeWidth={5} />
            </Appear>
          ) : (
            <Appear x={MARK_X + 6} amount={rejects[i]}>
              <path
                d="M -16 -16 L 16 16 M 16 -16 L -16 16"
                fill="none"
                stroke={colors.error}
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
