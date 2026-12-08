import { CheckMark, colors, MONO, Pill, XMark } from "./parts";
import { Appear } from "./shared";

export type Choice = { id: string; lines: string[]; mono?: boolean };

/** 問いの文。中心 x=960、y=190。 */
export function QuizHeading({ text, amount = 1 }: { text: string; amount?: number }) {
  return (
    <Appear x={960} y={190} amount={amount}>
      <text textAnchor="middle" fontSize={46} fontWeight={700} fill={colors.ink}>
        {text}
      </text>
    </Appear>
  );
}

/** 選択肢 3 つ。x=210..1710、1 つの高さ 160、y=300 から 200 おき。 */
export function QuizChoices({
  items,
  amounts = [1, 1, 1],
  mark = [0, 0, 0],
  tags = [0, 0, 0],
  tagText = ["", "", ""],
  dim = [0, 0, 0],
  correct = 1,
}: {
  items: Choice[];
  amounts?: readonly number[];
  mark?: readonly number[];
  tags?: readonly number[];
  tagText?: readonly string[];
  dim?: readonly number[];
  correct?: number;
}) {
  return (
    <g>
      {items.map((c, i) => {
        const y = 300 + i * 200;
        return (
          <Appear key={c.id} x={960} y={y + 80} amount={amounts[i] ?? 1}>
            <g opacity={1 - (dim[i] ?? 0) * 0.55}>
              <rect x={-750} y={-80} width={1500} height={160} rx={20} fill={colors.gray} />
              <circle cx={-690} r={34} fill={colors.violet} />
              <text x={-690} y={13} textAnchor="middle" fontSize={38} fontWeight={700} fill="white">
                {c.id}
              </text>
              {c.lines.map((line, row) => (
                <text
                  key={line}
                  x={-620}
                  y={12 + (row - (c.lines.length - 1) / 2) * 52}
                  fontSize={38}
                  fontFamily={c.mono ? MONO : undefined}
                  fill={colors.ink}
                >
                  {line}
                </text>
              ))}
            </g>
            {i === correct ? (
              <CheckMark x={690} y={0} amount={mark[i] ?? 0} size={30} />
            ) : (
              <XMark x={690} y={0} amount={mark[i] ?? 0} size={28} />
            )}
            {tagText[i] ? (
              <Pill
                x={440}
                y={-80}
                text={tagText[i]}
                font={28}
                fill="white"
                stroke={i === correct ? colors.green : colors.red}
                amount={tags[i] ?? 0}
              />
            ) : null}
          </Appear>
        );
      })}
    </g>
  );
}
