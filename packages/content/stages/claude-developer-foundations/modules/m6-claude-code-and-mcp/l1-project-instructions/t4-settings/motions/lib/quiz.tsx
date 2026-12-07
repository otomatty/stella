import { Check, Cross } from "./parts";
import { colors, type Item } from "./shared";

export type Choice = { id: string; lines: readonly string[] };

/** 選択肢の札。中心 x=1540、行の中心 y=QUIZ_Y(i)。幅 600、高さ 160。○・✕ は x=1790..1830。 */
export const QUIZ_X = 1540;
export const QUIZ_Y = (i: number) => 350 + i * 205;

export function ChoiceCard({ choice }: { choice: Choice }) {
  return (
    <g>
      <rect x={-300} y={-80} width={600} height={160} rx={18} fill={colors.gray} />
      <circle cx={-252} r={25} fill={colors.violet} />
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
  );
}

/**
 * 選択肢の部品の並び。show が負なら最初から出ている。
 * right は正解 (○)、wrong は誤り (✕。その選択肢は薄くなる)。at は文の番号。
 */
export function choiceItems(
  choices: readonly Choice[],
  opts: {
    show: number;
    right?: { i: number; at: number };
    wrong?: readonly { i: number; at: number }[];
  },
): Item[] {
  const items: Item[] = choices.map((choice, i) => {
    const wrong = opts.wrong?.find((w) => w.i === i);
    return {
      show: opts.show,
      delay: opts.show >= 0 ? i * 0.55 : 0,
      x: QUIZ_X,
      y: QUIZ_Y(i),
      dim: wrong ? { from: wrong.at, level: 0.55 } : undefined,
      children: <ChoiceCard choice={choice} />,
    };
  });
  if (opts.right) {
    items.push({
      show: opts.right.at,
      x: QUIZ_X + 270,
      y: QUIZ_Y(opts.right.i),
      children: <Check x={0} y={0} r={22} />,
    });
  }
  for (const w of opts.wrong ?? []) {
    items.push({
      show: w.at,
      delay: 0.2,
      x: QUIZ_X + 270,
      y: QUIZ_Y(w.i),
      children: <Cross x={0} y={0} />,
    });
  }
  return items;
}
