import { Appear, colors, Question } from "./kit";
import { TokenCard } from "./parts";

export const ITEMS = [
  { id: "A", lines: ["窓口アプリのトークンを", "断る"] },
  { id: "B", lines: ["2 つとも断る。", "発行元が同じなので"] },
  { id: "C", lines: ["受付アプリのトークンを", "断る"] },
];

/** 問題と答えで共通の左半分。2 つのトークンの札を横に並べる。 */
export function TokenPair({
  question,
  first,
  second,
  checks,
  focus = 0,
}: {
  question: number;
  first: number;
  second: number;
  checks: number;
  focus?: number;
}) {
  return (
    <g>
      <Question text="あて先の検査で断るのは、どれですか？" amount={question} />
      <Appear x={0} y={0} amount={first}>
        <text x={320} y={330} textAnchor="middle" fontSize={34} fontWeight={700} fill={colors.ink}>
          受付アプリ
        </text>
      </Appear>
      <Appear x={0} y={0} amount={second}>
        <text x={820} y={330} textAnchor="middle" fontSize={34} fontWeight={700} fill={colors.ink}>
          窓口アプリ
        </text>
      </Appear>
      <TokenCard
        x={100}
        y={360}
        full
        audience="在庫サービス"
        amount={first}
        issuer={checks}
        expiry={checks}
        focusAudience={focus}
      />
      <TokenCard
        x={600}
        y={360}
        full
        audience="注文照会"
        amount={second}
        issuer={checks}
        expiry={checks}
      />
    </g>
  );
}
