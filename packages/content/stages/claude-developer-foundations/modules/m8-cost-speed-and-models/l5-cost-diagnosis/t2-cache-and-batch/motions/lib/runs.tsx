import { colors, Focus, MONO, Tag } from "./parts";
import { Appear } from "./shared";

export type Run = { id: string; kind: "read" | "write" };

export const CARD = { x: 1090, y: 190, w: 740 };

/** バッチの結果の表。行ごとに出す量を渡す。左上が CARD。 */
export function RunsCard({
  title,
  x = CARD.x,
  runs,
  amount = 1,
  rows = runs.map(() => 1),
  focus = 0,
  focusFrom = 1,
  note,
  noteAmount = 1,
}: {
  title: string;
  x?: number;
  runs: readonly Run[];
  amount?: number;
  rows?: readonly number[];
  focus?: number;
  focusFrom?: number;
  note?: string;
  noteAmount?: number;
}) {
  const pitch = 130;
  const rowY = (i: number) => CARD.y + 150 + i * pitch;
  const height = 160 + runs.length * pitch + 20;
  return (
    <g>
      <Appear x={x + CARD.w / 2} y={CARD.y + height / 2} amount={amount}>
        <g transform={`translate(${-(x + CARD.w / 2)} ${-(CARD.y + height / 2)})`}>
          <rect
            x={x}
            y={CARD.y}
            width={CARD.w}
            height={height}
            rx={24}
            fill="white"
            stroke={colors.gray}
            strokeWidth={5}
          />
          <text x={x + 40} y={CARD.y + 64} fontSize={34} fontWeight={700} fill={colors.ink}>
            {title}
          </text>
          {note ? (
            <text
              x={x + 40}
              y={CARD.y + 110}
              fontSize={26}
              fill={colors.cache}
              opacity={noteAmount}
            >
              {note}
            </text>
          ) : null}
        </g>
      </Appear>
      {runs.map((run, i) => (
        <g key={run.id}>
          <Appear x={x} y={rowY(i)} amount={rows[i] * amount}>
            <text x={40} y={44} fontFamily={MONO} fontSize={32} fontWeight={600} fill={colors.ink}>
              {run.id}
            </text>
            <text
              x={CARD.w - 40}
              y={44}
              textAnchor="end"
              fontSize={30}
              fontWeight={600}
              fill={colors.ink}
            >
              6,400 トークン
            </text>
          </Appear>
          <Tag
            x={x + 240}
            y={rowY(i) + 2}
            text={run.kind === "read" ? "読み込み" : "書き込み"}
            fill={run.kind === "read" ? colors.cache : "white"}
            color={run.kind === "read" ? "white" : colors.ink}
            stroke={colors.cache}
            amount={rows[i] * amount}
          />
        </g>
      ))}
      <Focus
        x={x + 20}
        y={rowY(focusFrom) - 20}
        width={CARD.w - 40}
        height={(runs.length - focusFrom) * pitch - 20}
        amount={focus}
      />
    </g>
  );
}
