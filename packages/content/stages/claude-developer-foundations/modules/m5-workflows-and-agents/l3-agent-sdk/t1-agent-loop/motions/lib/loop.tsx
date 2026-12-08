import { colors, MONO } from "./parts";
import { Appear } from "./shared";

export const CHIP_Y = 640;
export const CHIP_X = [1170, 1460, 1750];
export const CHIP_W = 220;
export const STEPS = ["ツールを実行", "会話に足す", "Claude に送る"];

/** 3 つの手順の札と、くり返しの矢印。owner の色で塗る。 */
export function LoopDiagram({
  color,
  chips = [1, 1, 1],
  loopBack = 1,
  frame = 0,
  frameLabel = "",
  dashed = 0,
  pulse = -1,
}: {
  color: string;
  chips?: readonly number[];
  loopBack?: number;
  frame?: number;
  frameLabel?: string;
  dashed?: number;
  pulse?: number;
}) {
  return (
    <g>
      <Appear x={1460} y={690} amount={frame}>
        <rect
          x={-440}
          y={-190}
          width={880}
          height={400}
          rx={26}
          fill="none"
          stroke={color}
          strokeWidth={5}
        />
        <text x={-410} y={-136} fontSize={34} fontWeight={700} fill={color}>
          {frameLabel}
        </text>
        <rect
          x={-440}
          y={-190}
          width={880}
          height={400}
          rx={26}
          fill="none"
          stroke={colors.accent}
          strokeWidth={6}
          strokeDasharray="14 10"
          opacity={dashed}
        />
      </Appear>
      {STEPS.map((label, i) => (
        <Appear key={label} x={CHIP_X[i]} y={CHIP_Y} amount={chips[i]}>
          <rect
            x={-CHIP_W / 2}
            y={-48}
            width={CHIP_W}
            height={96}
            rx={16}
            fill={color}
            stroke={colors.accent}
            strokeWidth={pulse === i ? 6 : 0}
          />
          <text y={11} textAnchor="middle" fontSize={30} fontWeight={600} fill="white">
            {label}
          </text>
        </Appear>
      ))}
      {[0, 1].map((i) => (
        <g key={i} opacity={Math.min(chips[i], chips[i + 1])}>
          <path
            d={`M ${CHIP_X[i] + 122} ${CHIP_Y} H ${CHIP_X[i + 1] - 124}`}
            stroke={colors.ink}
            strokeWidth={5}
            strokeLinecap="round"
          />
          <path
            d={`M ${CHIP_X[i + 1] - 140} ${CHIP_Y - 13} L ${CHIP_X[i + 1] - 122} ${CHIP_Y} L ${CHIP_X[i + 1] - 140} ${CHIP_Y + 13}`}
            fill="none"
            stroke={colors.ink}
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ))}
      <g opacity={loopBack}>
        <path
          d={`M ${CHIP_X[2]} ${CHIP_Y + 52} C ${CHIP_X[2]} ${CHIP_Y + 150}, ${CHIP_X[0]} ${CHIP_Y + 150}, ${CHIP_X[0]} ${CHIP_Y + 60}`}
          fill="none"
          stroke={colors.ink}
          strokeWidth={5}
          strokeLinecap="round"
        />
        <path
          d={`M ${CHIP_X[0] - 13} ${CHIP_Y + 78} L ${CHIP_X[0]} ${CHIP_Y + 58} L ${CHIP_X[0] + 13} ${CHIP_Y + 78}`}
          fill="none"
          stroke={colors.ink}
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x={1460} y={CHIP_Y + 190} textAnchor="middle" fontSize={28} fill={colors.ink}>
          くり返す
        </text>
      </g>
    </g>
  );
}

export const monoFont = MONO;
