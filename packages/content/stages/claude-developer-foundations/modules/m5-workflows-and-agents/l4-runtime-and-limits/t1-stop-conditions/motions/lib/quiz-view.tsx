import { Appear } from "./shared";
import { Frame, Sheet, colors } from "./parts";

export const items = [
  { id: "A", lines: ["集計できた分を、", "最終の結果として表示する"] },
  { id: "B", lines: ["費用の上限で中断と表示し、", "session_id と費用を控える"] },
  { id: "C", lines: ["ResultMessage が届いたので、", "完了と表示して費用だけ控える"] },
];

/** 問題と答えで共通の左側。x=140..900。 */
export function CaseView({
  sheet = 1,
  noResult = 0,
  screen = "",
  frame = 0,
}: {
  sheet?: number;
  noResult?: number;
  screen?: string;
  frame?: number;
}) {
  return (
    <g>
      <Sheet
        x={140}
        y={330}
        width={760}
        title="届いた ResultMessage"
        rows={[
          { text: 'type: "result"' },
          { text: 'subtype: "error_max_budget_usd"', color: colors.budget },
          { text: "result: なし", amount: noResult },
        ]}
        dashedRows={[2]}
        font={30}
        amount={sheet}
      >
        <Frame x={12} y={73} width={736} height={48} amount={frame} />
      </Sheet>
      <Appear x={140} y={640} amount={screen ? 1 : 0}>
        <text x={380} y={-18} textAnchor="middle" fontSize={30} fill={colors.ink}>
          画面の表示
        </text>
        <rect width={760} height={130} rx={18} fill="white" stroke={colors.ink} strokeWidth={5} />
        <text x={380} y={80} textAnchor="middle" fontSize={34} fontWeight={600} fill={colors.ink}>
          {screen}
        </text>
      </Appear>
    </g>
  );
}
