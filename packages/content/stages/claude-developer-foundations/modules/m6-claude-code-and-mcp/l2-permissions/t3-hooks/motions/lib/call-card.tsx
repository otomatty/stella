import { colors, Cross, Panel, Tag } from "./parts";
import { Appear } from "./shared";

/** Bash の呼び出しの枠。x=60..1180。 */
export function CallCard({
  amount = 1,
  note = 1,
  hook = 0,
  stop = 0,
}: {
  amount?: number;
  note?: number;
  hook?: number;
  stop?: number;
}) {
  return (
    <g>
      <Panel x={60} y={250} w={1120} h={430} title="Bash の呼び出し" amount={amount}>
        <Tag text="rm -rf dist" mono font={36} x={620} y={430} amount={note} />
        <text
          x={620}
          y={590}
          textAnchor="middle"
          fontSize={32}
          fontWeight={600}
          fill={colors.deny}
          opacity={note}
        >
          実行の前に、必ず止めたい
        </text>
      </Panel>
      <g opacity={hook > 0 ? 1 : 0}>
        <path
          d="M 620 700 V 800"
          stroke={colors.ink}
          strokeWidth={6}
          strokeLinecap="round"
          opacity={hook}
        />
        <Appear x={620} y={860} amount={hook}>
          <rect x={-250} y={-48} width={500} height={96} rx={16} fill={colors.ink} />
          <text y={12} textAnchor="middle" fontSize={32} fontWeight={600} fill="white">
            PreToolUse のフック
          </text>
        </Appear>
        <Cross x={620} y={750} amount={stop} size={24} />
      </g>
    </g>
  );
}
