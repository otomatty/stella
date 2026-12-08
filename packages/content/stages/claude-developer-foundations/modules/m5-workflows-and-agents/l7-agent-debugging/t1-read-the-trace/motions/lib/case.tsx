import { Chip, colors, Frame } from "./parts";
import { Down, TraceRow } from "./trace";

/** 確認の問題と答えで共通の、左側の記録の図。x=170..1130 (中心 650)。 */
export function CaseView({
  r1 = 1,
  r2 = 1,
  frame = 0,
  fixedOrder = 0,
}: {
  r1?: number;
  r2?: number;
  frame?: number;
  fixedOrder?: number;
}) {
  const W = 960;
  const X = 650;
  const ys = [250, 470, 690];
  const textX = -110 + 330 * fixedOrder;
  return (
    <g>
      <TraceRow x={X} y={ys[0]} w={W} label="assistant" amount={r1}>
        <Chip x={110} y={0} text="tool_use ×3" color={colors.ink} font={28} mono />
      </TraceRow>
      <Down x={X} y={ys[0] + 62} amount={r2} />
      <TraceRow x={X} y={ys[1]} w={W} label="user" amount={r2}>
        <g opacity={1 - fixedOrder}>
          <Chip x={-110} y={0} text="テキスト" color={colors.ink} font={28} />
          <Chip x={210} y={0} text="tool_result ×3" color={colors.ink} font={28} mono />
        </g>
        <g opacity={fixedOrder}>
          <Chip x={-30} y={0} text="tool_result ×3" color={colors.ink} font={28} mono />
          <Chip x={330} y={0} text="テキスト" color={colors.ink} font={28} />
        </g>
        <Frame x={textX - 100} y={-48} width={200} height={96} amount={frame} />
      </TraceRow>
      <Down x={X} y={ys[1] + 62} amount={r2} />
      <TraceRow
        x={X}
        y={ys[2]}
        w={W}
        label="API"
        amount={r2}
        stroke={fixedOrder > 0.5 ? colors.ok : colors.error}
      >
        <g opacity={1 - fixedOrder}>
          <Chip x={110} y={0} text="400" color={colors.error} solid font={34} />
        </g>
        <g opacity={fixedOrder}>
          <Chip x={110} y={0} text="次の応答へ" color={colors.ok} solid font={30} />
        </g>
      </TraceRow>
    </g>
  );
}
