import { colors } from "./parts";
import { ResultCard } from "./result";
import { Appear } from "./shared";

/** 確認の問題と答えで共通の、左側の状況の図。x=100..1200。 */
export function CaseView({
  card = 1,
  screen = 1,
  empty = 1,
  text = "",
  frame = 0,
}: {
  card?: number;
  screen?: number;
  empty?: number;
  text?: string;
  frame?: number;
}) {
  return (
    <g>
      <ResultCard
        x={560}
        y={250}
        amount={card}
        subtype={1}
        result={1}
        value="error_max_turns"
        failed={1}
        frame={frame}
      />
      <Appear x={560} y={700} amount={screen}>
        <text y={-96} textAnchor="middle" fontSize={30} fill={colors.ink}>
          調査の画面
        </text>
        <rect
          x={-250}
          y={-72}
          width={500}
          height={150}
          rx={18}
          fill="white"
          stroke={colors.ink}
          strokeWidth={5}
        />
        <rect
          x={-220}
          y={-42}
          width={440}
          height={90}
          rx={10}
          fill="none"
          stroke={colors.gray}
          strokeWidth={4}
          strokeDasharray="8 8"
          opacity={empty}
        />
        <text y={14} textAnchor="middle" fontSize={28} fontWeight={600} fill={colors.ink}>
          {text}
        </text>
      </Appear>
    </g>
  );
}
