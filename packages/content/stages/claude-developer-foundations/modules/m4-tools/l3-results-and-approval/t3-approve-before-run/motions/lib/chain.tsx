import { colors, MONO } from "./parts";
import { Appear } from "./shared";

/** 関数の箱 (原点は中央)。 */
export function FnBox({
  x,
  y,
  amount = 1,
  fail = 0,
  text = "getOrderStatus",
  width = 560,
}: {
  x: number;
  y: number;
  amount?: number;
  fail?: number;
  text?: string;
  width?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect
        x={-width / 2}
        y={-45}
        width={width}
        height={90}
        rx={18}
        fill="white"
        stroke={colors.app}
        strokeWidth={6}
      />
      <rect
        x={-width / 2}
        y={-45}
        width={width}
        height={90}
        rx={18}
        fill="none"
        stroke={colors.error}
        strokeWidth={6}
        opacity={fail}
      />
      <text
        y={12}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize={36}
        fontWeight={600}
        fill={colors.app}
      >
        {text}
      </text>
    </Appear>
  );
}

/** 利用者の画面 (原点は中央)。 */
export function ScreenBox({
  x,
  y,
  amount = 1,
  lines = [],
  width = 400,
  title = "利用者の画面",
  dashed = false,
}: {
  x: number;
  y: number;
  amount?: number;
  lines?: readonly string[];
  width?: number;
  title?: string;
  dashed?: boolean;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <text y={-62} textAnchor="middle" fontSize={28} fill={colors.ink}>
        {title}
      </text>
      <rect
        x={-width / 2}
        y={-45}
        width={width}
        height={130}
        rx={18}
        fill="white"
        stroke={dashed ? colors.gray : colors.ink}
        strokeWidth={5}
        strokeDasharray={dashed ? "10 8" : undefined}
      />
      {lines.map((line, i) => (
        <text
          key={line}
          y={30 + (i - (lines.length - 1) / 2) * 38 - 10}
          textAnchor="middle"
          fontSize={28}
          fontWeight={600}
          fill={colors.ink}
        >
          {line}
        </text>
      ))}
    </Appear>
  );
}
