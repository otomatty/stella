import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import { colors } from "./parts";
import { Appear } from "./shared";

export const choiceTexts = [
  ["配送先を変える返事の", "例を二つ足す"],
  ["発送前だけ変えられる、と", "指示に書き足す"],
  ["回答の項目を、決まった", "形にそろえて返す"],
] as const;

/** 選択肢 3 枚。x=1060..1860、中心 y=300・520・740。 */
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
      {choiceTexts.map((lines, i) => (
        <Appear key={lines[0]} x={1460} y={300 + i * 220} amount={amounts[i]}>
          <g opacity={i === 1 ? 1 : 1 - (i === 0 ? rejectA : rejectC) * 0.4}>
            <rect x={-400} y={-90} width={800} height={180} rx={18} fill={colors.gray} />
            <circle cx={-350} r={27} fill={colors.answer} />
            <text x={-350} y={11} textAnchor="middle" fontSize={32} fontWeight={600} fill="white">
              {"ABC"[i]}
            </text>
            {lines.map((line, row) => (
              <text key={line} x={-300} y={11 + (row - 0.5) * 48} fontSize={34} fill={colors.ink}>
                {line}
              </text>
            ))}
          </g>
          {i === 1 ? (
            <Appear x={350} amount={answer}>
              <circle r={22} fill="none" stroke={GREEN} strokeWidth={6} />
            </Appear>
          ) : (
            <Appear x={350} amount={i === 0 ? rejectA : rejectC}>
              <path
                d="M -18 -18 L 18 18 M 18 -18 L -18 18"
                fill="none"
                stroke={RED}
                strokeWidth={6}
                strokeLinecap="round"
              />
            </Appear>
          )}
        </Appear>
      ))}
    </g>
  );
}

/** S12 の記録。x=60..960。 */
export function CaseRecord({
  amounts = [1, 1, 1],
  focus = -1,
}: {
  amounts?: readonly number[];
  focus?: number;
}) {
  const rows = [
    { tag: "S12 の回答", tagColor: colors.answer, text: "配送先を変更しました。", fill: "#EBDDF7" },
    { tag: "規約", tagColor: colors.ink, text: "変更は、発送前だけ", fill: colors.soft },
    { tag: "指示", tagColor: colors.prompt, text: "配送先の変更を案内する", fill: "#DCE7FD" },
  ];
  return (
    <g>
      {rows.map((row, i) => (
        <Appear key={row.tag} x={510} y={290 + i * 220} amount={amounts[i]}>
          <rect x={-420} y={-80} width={840} height={160} rx={18} fill={row.fill} />
          <rect
            x={-398}
            y={-70}
            width={row.tag.length * 26 + 40}
            height={44}
            rx={22}
            fill={row.tagColor}
          />
          <text
            x={-398 + (row.tag.length * 26 + 40) / 2}
            y={-39}
            textAnchor="middle"
            fontSize={26}
            fontWeight={600}
            fill="white"
          >
            {row.tag}
          </text>
          <text y={36} textAnchor="middle" fontSize={40} fontWeight={600} fill={colors.ink}>
            {row.text}
          </text>
          <rect
            x={-426}
            y={-86}
            width={852}
            height={172}
            rx={22}
            fill="none"
            stroke={colors.accent}
            strokeWidth={5}
            opacity={focus === i ? 1 : 0}
          />
        </Appear>
      ))}
    </g>
  );
}
