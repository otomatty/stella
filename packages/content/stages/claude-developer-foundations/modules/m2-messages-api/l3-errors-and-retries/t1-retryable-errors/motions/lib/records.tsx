import { colors, Mark, MONO, Pill } from "./parts";
import { Appear } from "./shared";

export const records = [
  { id: "A", order: "R51", status: "HTTP 400", detail: "invalid_request_error" },
  { id: "B", order: "R52", status: "HTTP 529", detail: "overloaded_error" },
  { id: "C", order: "R53", status: "HTTP 401", detail: "authentication_error" },
] as const;

const X = 960;
const Y0 = 380;
const STEP = 190;
const tagText = ["直してから送る", "送り直しの候補", "キーを直す"];

/** 運用ログの 3 件。x=210..1710、1 件の高さ 150。○・✕ は x=1660 に出る。 */
export function RecordChoices({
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
  return (
    <g>
      {records.map((r, i) => (
        <Appear key={r.id} x={X} y={Y0 + i * STEP} amount={amounts[i]} opacity={1 - dim[i] * 0.55}>
          <rect x={-750} y={-75} width={1500} height={150} rx={20} fill={colors.gray} />
          <circle cx={-690} r={30} fill={colors.muted} />
          <text x={-690} y={12} textAnchor="middle" fontSize={34} fontWeight={600} fill="white">
            {r.id}
          </text>
          <text x={-630} y={12} fontSize={36} fontWeight={700} fontFamily={MONO} fill={colors.ink}>
            {r.order}
          </text>
          <Pill x={-380} y={0} text={r.status} font={32} fill={colors.ink} color="white" mono />
          <text x={-250} y={13} fontSize={36} fontWeight={600} fontFamily={MONO} fill={colors.ink}>
            {r.detail}
          </text>
          <Pill x={500} y={0} text={tagText[i]} font={28} fill="white" amount={tags[i]} />
          <Mark x={700} y={0} kind={i === 1 ? "ok" : "ng"} amount={marks[i]} />
        </Appear>
      ))}
    </g>
  );
}
