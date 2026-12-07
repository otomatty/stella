import { Card, colors } from "./parts";
import { Appear } from "./shared";

export type Topic = "return" | "address";
export type Msg = { id: string; topic: Topic; role: "user" | "assistant"; text: string };
export const R1: Msg = { id: "r1", topic: "return", role: "user", text: "返品の方法は？" };
export const RA1: Msg = {
  id: "ra1",
  topic: "return",
  role: "assistant",
  text: "送り状を同封します",
};
export const R2: Msg = { id: "r2", topic: "return", role: "user", text: "返送の期限は？" };
export const D1: Msg = { id: "d1", topic: "address", role: "user", text: "届け先を変えたい" };
export const DA1: Msg = {
  id: "da1",
  topic: "address",
  role: "assistant",
  text: "新しい住所をどうぞ",
};

// 返品 = 青、配送先 = 紫。assistant の札は薄い灰色の地。
export const topicColor = { return: colors.user, address: colors.system };

export function MsgCard({
  msg,
  x,
  y,
  w = 620,
  font = 26,
  amount = 1,
  opacity = 1,
  frame = 0,
  dashed = false,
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
}) {
  return (
    <Card
      x={x}
      y={y}
      w={w}
      font={font}
      color={topicColor[msg.topic]}
      lines={[msg.text]}
      amount={amount}
      opacity={opacity}
      frame={frame}
      dashed={dashed}
      fill={msg.role === "assistant" ? "#F1F1F4" : "white"}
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
