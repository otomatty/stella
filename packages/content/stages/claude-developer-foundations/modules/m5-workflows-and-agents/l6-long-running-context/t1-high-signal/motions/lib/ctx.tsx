import { Blk, colors } from "./kit";

// 枠 (コンテキスト) の中の札の置き場。x=1100..1580 (w=480)。
export const WIN = { x: 1080, y: 150, w: 520, h: 760 };
export const IN_X = WIN.x + 20;
export const IN_W = WIN.w - 40;

export const chapters = [
  { id: "ship", label: "配送の章", h: 120, y: 175, blue: false },
  { id: "ret", label: "返品の章", h: 76, y: 307, blue: true },
  { id: "warr", label: "保証の章", h: 120, y: 395, blue: false },
  { id: "pay", label: "支払いの章", h: 120, y: 527, blue: false },
  { id: "log", label: "過去の記録", h: 170, y: 659, blue: false },
] as const;

export function StackBlock({
  id,
  amount = 1,
  opacity = 1,
  focus = 0,
}: {
  id: (typeof chapters)[number]["id"];
  amount?: number;
  opacity?: number;
  focus?: number;
}) {
  const c = chapters.find((item) => item.id === id) ?? chapters[0];
  return (
    <Blk
      x={IN_X}
      y={c.y}
      w={IN_W}
      h={c.h}
      lines={[c.label]}
      fill={c.blue ? colors.blue : colors.gray}
      ink={c.blue ? "white" : colors.ink}
      amount={amount}
      opacity={opacity}
      focus={focus}
    />
  );
}
