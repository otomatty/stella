import { Appear, colors, Focus } from "./kit";

/** 端末の画面。原点は左上。 */
export function Terminal({
  x,
  y,
  w = 300,
  h = 90,
  label,
  amount,
  focus = 0,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  label: string;
  amount: number;
  focus?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect width={w} height={h} rx={14} fill={colors.muted} />
      <rect x={10} y={10} width={w - 20} height={h - 20} rx={6} fill="white" />
      <text
        x={w / 2}
        y={h / 2 + 11}
        textAnchor="middle"
        fontSize={30}
        fontWeight={600}
        fill={colors.ink}
      >
        {label}
      </text>
      <Focus x={0} y={0} w={w} h={h} amount={focus} radius={20} />
    </Appear>
  );
}

/** 色つきの角丸の箱。原点は左上。 */
export function Block({
  x,
  y,
  w,
  h,
  fill,
  text,
  sub,
  amount,
  focus = 0,
  font = 32,
  color = "white",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
  text: string;
  sub?: string;
  amount: number;
  focus?: number;
  font?: number;
  color?: string;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect width={w} height={h} rx={18} fill={fill} />
      <text
        x={w / 2}
        y={sub ? h / 2 - 4 : h / 2 + font * 0.36}
        textAnchor="middle"
        fontSize={font}
        fontWeight={700}
        fill={color}
      >
        {text}
      </text>
      {sub ? (
        <text x={w / 2} y={h / 2 + 34} textAnchor="middle" fontSize={26} fill={color}>
          {sub}
        </text>
      ) : null}
      <Focus x={0} y={0} w={w} h={h} amount={focus} radius={22} />
    </Appear>
  );
}
