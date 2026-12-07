import { colors } from "./parts";
import { Mark } from "./parts";
import { Appear } from "./shared";

export type ChoiceItem = { id: string; lines: readonly string[] };

/** 右側に縦に並ぶ 3 つの選択肢。中心 x=1540、1 枚 600×160。○・✕ は右端。 */
export function ChoiceCards({
  items,
  amounts = [1, 1, 1],
  marks = [0, 0, 0],
  answer = 0,
  dim = [0, 0, 0],
  x = 1540,
  top = 350,
  step = 205,
}: {
  items: readonly ChoiceItem[];
  amounts?: readonly number[];
  marks?: readonly number[];
  answer?: number;
  dim?: readonly number[];
  x?: number;
  top?: number;
  step?: number;
}) {
  return (
    <g>
      {items.map((item, i) => (
        <Appear key={item.id} x={x} y={top + i * step} amount={amounts[i]}>
          <g opacity={1 - dim[i] * 0.55}>
            <rect x={-300} y={-80} width={600} height={160} rx={18} fill={colors.gray} />
            <circle cx={-252} r={25} fill={colors.muted} />
            <text x={-252} y={10} textAnchor="middle" fontSize={30} fontWeight={600} fill="white">
              {item.id}
            </text>
            {item.lines.map((line, row) => (
              <text
                key={line}
                x={-208}
                y={10 + (row - (item.lines.length - 1) / 2) * 42}
                fontSize={28}
                fill={colors.ink}
              >
                {line}
              </text>
            ))}
          </g>
          <Mark x={268} y={0} kind={i === answer ? "ok" : "ng"} amount={marks[i]} size={20} />
        </Appear>
      ))}
    </g>
  );
}
