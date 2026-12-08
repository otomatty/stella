import { colors, MONO } from "./parts";
import { Appear } from "./shared";

/** 親の会話の札。原点は中心。 */
export function HistoryCard({
  x,
  y,
  text,
  amount = 1,
  opacity = 1,
  frame = 0,
  w = 400,
}: {
  x: number;
  y: number;
  text: string;
  amount?: number;
  opacity?: number;
  frame?: number;
  w?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect
        x={-w / 2}
        y={-36}
        width={w}
        height={72}
        rx={14}
        fill="white"
        stroke={colors.claude}
        strokeWidth={4}
      />
      <text y={10} textAnchor="middle" fontSize={26} fontWeight={600} fill={colors.ink}>
        {text}
      </text>
      <rect
        x={-w / 2 - 8}
        y={-44}
        width={w + 16}
        height={88}
        rx={18}
        fill="none"
        stroke={colors.accent}
        strokeWidth={5}
        opacity={frame}
      />
    </Appear>
  );
}

/** 親から渡る prompt の紙片。2 行。 */
export function Slip({
  x,
  y,
  lines,
  amount = 1,
}: {
  x: number;
  y: number;
  lines: readonly [string, string];
  amount?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect x={-150} y={-52} width={300} height={104} rx={14} fill={colors.app} />
      {lines.map((line, i) => (
        <text
          key={line}
          y={-4 + i * 38}
          textAnchor="middle"
          fontSize={26}
          fontWeight={600}
          fill="white"
        >
          {line}
        </text>
      ))}
    </Appear>
  );
}

/** サブエージェントの枠。原点は左上。 */
export function SubBox({
  x,
  y,
  w,
  h,
  title,
  amount = 1,
  dashed = 0,
  frame = 0,
  solid = 1,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  amount?: number;
  dashed?: number;
  frame?: number;
  solid?: number;
}) {
  return (
    <Appear x={x + w / 2} y={y + h / 2} amount={amount}>
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={24}
        fill="none"
        stroke={colors.sdk}
        strokeWidth={5}
        opacity={solid}
      />
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={24}
        fill="none"
        stroke={colors.accent}
        strokeWidth={6}
        strokeDasharray="14 10"
        opacity={Math.max(dashed, frame)}
      />
      <text
        x={-w / 2 + 28}
        y={-h / 2 + 52}
        fontFamily={MONO}
        fontSize={32}
        fontWeight={700}
        fill={colors.sdk}
      >
        {title}
      </text>
    </Appear>
  );
}

/** サブエージェントが書いた文の札。原点は中心。 */
export function Reply({
  x,
  y,
  text,
  amount = 1,
  w = 640,
}: {
  x: number;
  y: number;
  text: string;
  amount?: number;
  w?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect x={-w / 2} y={-40} width={w} height={80} rx={14} fill={colors.gray} />
      <text y={10} textAnchor="middle" fontSize={28} fontWeight={600} fill={colors.ink}>
        {text}
      </text>
    </Appear>
  );
}
