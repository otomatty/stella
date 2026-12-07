import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import { colors, MONO, Pill } from "./parts";
import { Appear } from "./shared";

export const records = [
  { id: "A", order: "R31", status: "HTTP 529", detail: "overloaded_error", color: colors.error },
  {
    id: "B",
    order: "R32",
    status: "HTTP 200",
    detail: "stop_reason: max_tokens",
    color: colors.stop,
  },
  {
    id: "C",
    order: "R33",
    status: "HTTP 200",
    detail: "stop_reason: end_turn",
    color: colors.stop,
  },
] as const;

const X = 960;
const Y0 = 380;
const STEP = 190;

/** 運用ログの 3 件。x=210..1710、1 件の高さ 150。○・✕ は x=1660 に出る。 */
export function RecordChoices({
  amounts = [1, 1, 1],
  marks = [0, 0, 0],
  tags = [0, 0, 0],
  dim = [0, 0, 0],
}: {
  amounts?: readonly number[];
  /** 0 のとき何も出さない。A・C は ✕、B は ○。 */
  marks?: readonly number[];
  tags?: readonly number[];
  dim?: readonly number[];
}) {
  const tagText = ["送り直しの候補", "max_tokens を見直す", "直す点なし"];
  return (
    <g>
      {records.map((r, i) => (
        <Appear key={r.id} x={X} y={Y0 + i * STEP} amount={amounts[i]} opacity={1 - dim[i] * 0.55}>
          <rect x={-750} y={-75} width={1500} height={150} rx={20} fill={colors.gray} />
          <circle cx={-690} r={30} fill={colors.stop} />
          <text x={-690} y={12} textAnchor="middle" fontSize={34} fontWeight={600} fill="white">
            {r.id}
          </text>
          <text x={-630} y={12} fontSize={36} fontWeight={700} fontFamily={MONO} fill={colors.ink}>
            {r.order}
          </text>
          <Pill x={-380} y={0} text={r.status} font={32} fill={colors.status} color="white" mono />
          <text x={-250} y={13} fontSize={36} fontWeight={600} fontFamily={MONO} fill={r.color}>
            {r.detail}
          </text>
          <Pill x={470} y={0} text={tagText[i]} font={28} fill="white" amount={tags[i]} />
          <Appear x={700} amount={marks[i]}>
            {i === 1 ? (
              <circle r={26} fill="none" stroke={GREEN} strokeWidth={6} />
            ) : (
              <path
                d="M -20 -20 L 20 20 M 20 -20 L -20 20"
                fill="none"
                stroke={RED}
                strokeWidth={6}
                strokeLinecap="round"
              />
            )}
          </Appear>
        </Appear>
      ))}
    </g>
  );
}
