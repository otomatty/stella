import { colors } from "./parts";
import { SessionRow } from "./session";
import { Appear } from "./shared";

/** 確認の問題と答えで共通の、左側の状況の図。x=100..1200。 */
export function CaseView({
  folder = 1,
  first = 1,
  second = 1,
  frame = 0,
  frame2 = 0,
  dim = 0,
}: {
  folder?: number;
  first?: number;
  second?: number;
  frame?: number;
  frame2?: number;
  dim?: number;
}) {
  return (
    <g>
      <Appear x={600} y={520} amount={folder}>
        <rect
          x={-440}
          y={-260}
          width={880}
          height={520}
          rx={26}
          fill="none"
          stroke={colors.muted}
          strokeWidth={4}
          strokeDasharray="12 10"
        />
        <text x={-410} y={-206} fontSize={30} fontWeight={700} fill={colors.muted}>
          同じフォルダー
        </text>
      </Appear>
      <SessionRow
        x={600}
        y={440}
        w={780}
        id="s42"
        title="O-42 の調査"
        note="error_max_turns"
        amount={first}
        frame={frame}
      />
      <SessionRow
        x={600}
        y={620}
        w={780}
        id="s81"
        title="O-81 の破損調査"
        note="最新  success"
        amount={second}
        opacity={1 - dim * 0.6}
        frame={frame2}
      />
    </g>
  );
}
