// 文と動きの対応 (二列の札)
// 0 「人が通した四件と、採点器が通した四件を、並べます。」「人」「採点器」の二つの行に R1〜R5 の灰色の札が並ぶ。
// 1 「通した件数は、どちらも四件です。」右に「4 / 5」の札が二つ。
// 2 「では、通した四件は、同じ回答でしょうか。」ピンクの枠と「?」。考える間をとる。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Chip, colors, Frame, progress, QuestionMark, Stage, useBeats } from "./lib/kit";

const ids = ["R1", "R2", "R3", "R4", "R5"];
const rows = [
  { y: 400, label: "人", color: colors.input },
  { y: 620, label: "採点器", color: colors.claude },
];

export default function Guess({ beats }: MotionProps) {
  const at = useBeats(beats, [3.6, 2.8, 3.4]);
  return (
    <Stage>
      {rows.map((row, r) => (
        <g key={row.label}>
          <Chip
            x={250}
            y={row.y}
            text={row.label}
            color={row.color}
            solid
            font={44}
            amount={progress(at(0), r * 0.4, 0.4)}
          />
          {ids.map((id, i) => (
            <Appear
              key={id}
              x={540 + i * 190}
              y={row.y}
              amount={progress(at(0), 0.6 + r * 0.4 + i * 0.15, 0.3)}
            >
              <rect x={-75} y={-55} width={150} height={110} rx={16} fill={colors.gray} />
              <text textAnchor="middle" y={14} fontSize={44} fontWeight={700} fill={colors.ink}>
                {id}
              </text>
            </Appear>
          ))}
          <Chip
            x={1640}
            y={row.y}
            text="4 / 5"
            color={row.color}
            font={44}
            amount={progress(at(1), r * 0.4, 0.4)}
          />
        </g>
      ))}
      <Frame x={430} y={310} w={980} h={400} amount={progress(at(2), 0, 0.3)} />
      <QuestionMark x={1000} y={900} amount={progress(at(2), 0.2, 0.4)} size={150} />
    </Stage>
  );
}
