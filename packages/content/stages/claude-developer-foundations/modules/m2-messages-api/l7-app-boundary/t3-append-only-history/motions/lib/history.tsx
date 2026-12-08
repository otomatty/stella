import { Card, colors } from "./parts";
import { Appear } from "./shared";

export type Msg = { id: string; role: "user" | "assistant"; text: string };
export const U1: Msg = { id: "u1", role: "user", text: "返品の案内文を作って" };
export const A1: Msg = { id: "a1", role: "assistant", text: "案内文を作りました" };
export const U2: Msg = { id: "u2", role: "user", text: "返送のときは受付に寄る、と加えて" };
export const A2: Msg = { id: "a2", role: "assistant", text: "受付に寄る一文を足しました" };

/** 履歴の 1 件。user = 青、assistant = 黒。 */
export function MsgCard({
  msg,
  x,
  y,
  w = 700,
  font = 28,
  amount = 1,
  opacity = 1,
  frame = 0,
  dashed = false,
  text,
}: {
  msg: Msg;
  x: number;
  y: number;
  w?: number;
  font?: number;
  amount?: number;
  opacity?: number;
  frame?: number;
  dashed?: boolean;
  text?: string;
}) {
  return (
    <Card
      x={x}
      y={y}
      w={w}
      font={font}
      color={msg.role === "user" ? colors.user : colors.ink}
      lines={[text ?? msg.text]}
      amount={amount}
      opacity={opacity}
      frame={frame}
      dashed={dashed}
    />
  );
}

/** 保存場所の枠。原点は中央。 */
export function Shelf({
  x,
  y,
  w,
  h,
  label,
  amount = 1,
  frame = 0,
  opacity = 1,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  amount?: number;
  frame?: number;
  opacity?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={22}
        fill="#F5F5F7"
        stroke={colors.gray}
        strokeWidth={5}
      />
      <text x={-w / 2 + 28} y={-h / 2 + 46} fontSize={30} fontWeight={700} fill={colors.ink}>
        {label}
      </text>
      <rect
        x={-w / 2 - 10}
        y={-h / 2 - 10}
        width={w + 20}
        height={h + 20}
        rx={28}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={frame}
      />
    </Appear>
  );
}
