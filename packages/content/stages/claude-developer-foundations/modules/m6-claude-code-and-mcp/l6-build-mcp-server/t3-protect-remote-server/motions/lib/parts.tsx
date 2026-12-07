import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import { Appear, colors, Focus, MONO } from "./kit";

/** ○ か ✕ の印。原点は中心。 */
export function Verdict({
  ok,
  x,
  y,
  amount,
}: {
  ok: boolean;
  x: number;
  y: number;
  amount: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      {ok ? (
        <circle r={20} fill="none" stroke={GREEN} strokeWidth={6} />
      ) : (
        <path
          d="M -18 -18 L 18 18 M 18 -18 L -18 18"
          fill="none"
          stroke={RED}
          strokeWidth={7}
          strokeLinecap="round"
        />
      )}
    </Appear>
  );
}

/**
 * トークンの札。原点は左上。w=440。
 * full: 発行元・期限・あて先の 3 行 (h=290)。それ以外はあて先だけの 1 行 (h=130)。
 */
export function TokenCard({
  x,
  y,
  audience,
  full = false,
  amount,
  focusAudience = 0,
  issuer,
  expiry,
}: {
  x: number;
  y: number;
  audience: string;
  full?: boolean;
  amount: number;
  focusAudience?: number;
  issuer?: number;
  expiry?: number;
}) {
  const h = full ? 290 : 130;
  const rowY = full ? 230 : 86;
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect width={440} height={h} rx={20} fill="white" stroke={colors.token} strokeWidth={6} />
      <rect width={440} height={56} rx={20} fill={colors.token} />
      <rect y={30} width={440} height={26} fill={colors.token} />
      <text x={30} y={40} fontSize={30} fontWeight={700} fill="white">
        トークン
      </text>
      {full ? (
        <g>
          <text x={30} y={112} fontSize={30} fill={colors.ink}>
            発行元
          </text>
          <text x={30} y={171} fontSize={30} fill={colors.ink}>
            期限
          </text>
          <Verdict ok x={390} y={102} amount={issuer ?? 0} />
          <Verdict ok x={390} y={161} amount={expiry ?? 0} />
        </g>
      ) : null}
      <text x={30} y={rowY} fontSize={30} fill={colors.ink}>
        あて先
      </text>
      <text x={410} y={rowY} textAnchor="end" fontSize={30} fontWeight={700} fill={colors.ink}>
        {audience}
      </text>
      <Focus x={150} y={rowY - 38} w={270} h={54} amount={focusAudience} radius={12} />
    </Appear>
  );
}

/** 受け口のサーバー。原点は左上。 */
export function ServerBox({
  x,
  y,
  w = 260,
  h = 230,
  amount,
  focus = 0,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  amount: number;
  focus?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect width={w} height={h} rx={20} fill={colors.ink} />
      <text x={w / 2} y={h / 2 - 6} textAnchor="middle" fontSize={30} fontWeight={700} fill="white">
        注文照会
      </text>
      <text
        x={w / 2}
        y={h / 2 + 36}
        textAnchor="middle"
        fontSize={30}
        fontWeight={700}
        fill="white"
      >
        サーバー
      </text>
      <Focus x={0} y={0} w={w} h={h} amount={focus} radius={24} />
    </Appear>
  );
}

export function MonoCard({
  x,
  y,
  w,
  h = 84,
  fill,
  lines,
  amount,
  focus = 0,
  font = 30,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  fill: string;
  lines: readonly { text: string; amount?: number }[];
  amount: number;
  focus?: number;
  font?: number;
}) {
  const step = font * 1.5;
  const top = (h - lines.length * step) / 2;
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect width={w} height={h} rx={16} fill={fill} />
      {lines.map((line, i) => (
        <text
          key={line.text}
          x={30}
          y={top + step * i + font * 1.1}
          fontFamily={MONO}
          fontSize={font}
          fontWeight={600}
          fill="white"
          opacity={line.amount ?? 1}
        >
          {line.text}
        </text>
      ))}
      <Focus x={0} y={0} w={w} h={h} amount={focus} radius={20} />
    </Appear>
  );
}
