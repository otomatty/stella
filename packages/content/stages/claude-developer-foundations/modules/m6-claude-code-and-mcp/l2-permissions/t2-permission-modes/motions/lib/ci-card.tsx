import { colors, Panel, Tag } from "./parts";

/** 夜間の CI の枠。x=60..1180。 */
export function CiCard({
  title = 1,
  rows = 1,
  focus = 0,
}: {
  title?: number;
  rows?: number;
  focus?: number;
}) {
  return (
    <g>
      <Panel x={60} y={250} w={1120} h={560} title="夜間の CI" amount={title}>
        <text x={110} y={400} fontSize={32} fill={colors.ink} opacity={title}>
          人は見ていない
        </text>
        <text x={110} y={510} fontSize={32} fill={colors.ink} opacity={rows}>
          許したい操作
        </text>
        <Tag text="npm test" mono x={500} y={500} amount={rows} font={30} />
        <Tag text="Read" mono x={760} y={500} amount={rows} font={30} />
        <text x={110} y={650} fontSize={32} fill={colors.ink} opacity={rows}>
          それ以外
        </text>
        <text x={500} y={650} fontSize={32} fontWeight={600} fill={colors.deny} opacity={rows}>
          止めたい
        </text>
        <rect
          x={90}
          y={595}
          width={1060}
          height={90}
          rx={16}
          fill="none"
          stroke={colors.accent}
          strokeWidth={5}
          opacity={focus}
        />
      </Panel>
    </g>
  );
}
