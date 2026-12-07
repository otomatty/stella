import { colors, MONO, Pill, Sheet, textWidth } from "./parts";
import { Appear } from "./shared";

/** リポジトリの枠。中心 (x, y)、幅 560・高さ 460。中に Skill とフックを置く。 */
export function RepoBox({
  x,
  y,
  title,
  amount,
  skill = 1,
  hook = 1,
  edited = 0,
  stale = 0,
  frame = 0,
}: {
  x: number;
  y: number;
  title: string;
  amount: number;
  skill?: number;
  hook?: number;
  edited?: number;
  stale?: number;
  frame?: number;
}) {
  return (
    <g>
      <Appear x={x} y={y} amount={amount}>
        <rect
          x={-280}
          y={-230}
          width={560}
          height={460}
          rx={26}
          fill="white"
          stroke={colors.gray}
          strokeWidth={7}
        />
        <text y={-170} textAnchor="middle" fontSize={40} fontWeight={700} fill={colors.ink}>
          {title}
        </text>
        <rect
          x={-290}
          y={-240}
          width={580}
          height={480}
          rx={32}
          fill="none"
          stroke={colors.accent}
          strokeWidth={4}
          opacity={frame}
        />
      </Appear>
      <Sheet
        x={x - 110}
        y={y + 20}
        w={160}
        h={200}
        color={colors.violet}
        rows={4}
        amount={skill}
        opacity={1 - stale * 0.45}
      />
      <Appear x={x - 110} y={y + 20} amount={edited}>
        <circle cx={70} cy={-100} r={22} fill={colors.accent} />
        <path
          d="M 60 -100 L 68 -92 L 82 -110"
          fill="none"
          stroke="white"
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Appear>
      <Pill
        x={x + 110}
        y={y + 20}
        text="フック"
        font={34}
        fill={colors.amber}
        color="white"
        amount={hook}
      />
      <Pill
        x={x - 110}
        y={y + 170}
        text="古い手順"
        font={28}
        fill="white"
        stroke={colors.gray}
        amount={stale}
      />
    </g>
  );
}

export { MONO, textWidth };
