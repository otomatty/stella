import { colors, MONO } from "./parts";
import { Appear } from "./shared";

export const SUB = "#8330C7";
export const RES = "#2563EB";

/** 届くメッセージの札。原点は中心。 */
export function MessageCard({
  x,
  y,
  label,
  amount = 1,
}: {
  x: number;
  y: number;
  label: string;
  amount?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect x={-330} y={-36} width={660} height={72} rx={14} fill={colors.gray} />
      <text x={-300} y={10} fontFamily={MONO} fontSize={28} fontWeight={600} fill={colors.ink}>
        {label}
      </text>
    </Appear>
  );
}

/** ResultMessage の札。subtype と result の 2 行。 */
export function ResultCard({
  x,
  y,
  amount = 1,
  subtype = 0,
  result = 0,
  value = "success",
  failed = 0,
  frame = 0,
  w = 660,
}: {
  x: number;
  y: number;
  amount?: number;
  subtype?: number;
  result?: number;
  value?: string;
  failed?: number;
  frame?: number;
  w?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect
        x={-w / 2}
        y={-30}
        width={w}
        height={290}
        rx={18}
        fill="white"
        stroke={colors.ink}
        strokeWidth={5}
      />
      <text
        x={-w / 2 + 30}
        y={24}
        fontFamily={MONO}
        fontSize={30}
        fontWeight={700}
        fill={colors.ink}
      >
        ResultMessage
      </text>
      <g opacity={subtype}>
        <text x={-w / 2 + 30} y={116} fontFamily={MONO} fontSize={28} fill={SUB}>
          subtype:
        </text>
        <rect x={-w / 2 + 190} y={80} width={w - 220} height={52} rx={12} fill={SUB} />
        <text
          x={-w / 2 + 190 + (w - 220) / 2}
          y={118}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={28}
          fontWeight={600}
          fill="white"
        >
          {value}
        </text>
        <rect
          x={-w / 2 + 180}
          y={72}
          width={w - 200}
          height={68}
          rx={16}
          fill="none"
          stroke={colors.accent}
          strokeWidth={5}
          opacity={frame}
        />
      </g>
      <g opacity={result * (1 - failed * 0.75)}>
        <text x={-w / 2 + 30} y={214} fontFamily={MONO} fontSize={28} fill={RES}>
          result:
        </text>
        <rect
          x={-w / 2 + 190}
          y={178}
          width={w - 220}
          height={52}
          rx={12}
          fill="none"
          stroke={RES}
          strokeWidth={4}
        />
        <text x={-w / 2 + 210} y={216} fontFamily={MONO} fontSize={28} fill={colors.ink}>
          {failed > 0.5 ? "—" : '"…"'}
        </text>
      </g>
    </Appear>
  );
}
