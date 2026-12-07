import { Appear } from "./shared";
import { Check, colors, Cross, MONO } from "./parts";

// 控えの候補。行は x=210..1710 (幅 1500)、高さ 140。中心 y は 400・570・740。
export const candidates = [
  { id: "A", text: "D8 | B | 結果を tool_use_id で結ぶ | 結果を返す" },
  { id: "B", text: "D8 | A | 結果を tool_use_id で結ぶ | 結果を返す" },
  { id: "C", text: "D8 | A | ツールが苦手 | 第 4 章すべて" },
];
const Y = [400, 570, 740];

export function Candidates({
  amounts = [1, 1, 1],
  marks = [0, 0, 0],
  tags = [0, 0, 0],
  dim = [0, 0, 0],
}: {
  amounts?: readonly number[];
  marks?: readonly number[];
  tags?: readonly number[];
  dim?: readonly number[];
}) {
  const tagTexts = ["採った案が正解", "選んだ案と事実がそろう", "事実ではなく感想"];
  const tagColors = [colors.ng, colors.ok, colors.ng];
  return (
    <g>
      {candidates.map((c, i) => (
        <g key={c.id}>
          <Appear x={960} y={Y[i]} amount={amounts[i]} opacity={1 - dim[i] * 0.55}>
            <rect x={-750} y={-70} width={1500} height={140} rx={18} fill={colors.gray} />
            <circle cx={-690} r={28} fill={colors.muted} />
            <text x={-690} y={10} textAnchor="middle" fontSize={30} fontWeight={600} fill="white">
              {c.id}
            </text>
            <text x={-630} y={11} fontSize={30} fontFamily={MONO} fill={colors.ink}>
              {c.text}
            </text>
          </Appear>
          <g opacity={tags[i]}>
            <rect
              x={1180}
              y={Y[i] - 26}
              width={420}
              height={52}
              rx={12}
              fill="white"
              stroke={tagColors[i]}
              strokeWidth={3}
            />
            <text
              x={1390}
              y={Y[i] + 10}
              textAnchor="middle"
              fontSize={28}
              fontWeight={700}
              fill={tagColors[i]}
            >
              {tagTexts[i]}
            </text>
          </g>
          {i === 1 ? (
            <Check x={1650} y={Y[i]} amount={marks[i]} />
          ) : (
            <Cross x={1650} y={Y[i]} amount={marks[i]} />
          )}
        </g>
      ))}
    </g>
  );
}
