import { Arrow, Card, colors } from "./parts";

// 右側の図。x=1080..1870。S2・S3 で同じ位置を使う。
export const SYS = { x: 1230, y: 400 };
export const USR = { x: 1690, y: 400 };

export function SystemCard({
  label,
  amount = 1,
  frame = 0,
  opacity = 1,
}: {
  label: string;
  amount?: number;
  frame?: number;
  opacity?: number;
}) {
  return (
    <Card
      {...SYS}
      w={400}
      font={30}
      color={colors.system}
      label={label}
      lines={["届く日が分からなければ", "窓口を案内する"]}
      amount={amount}
      frame={frame}
      opacity={opacity}
    />
  );
}

export function UserCard({
  label,
  amount = 1,
  frame = 0,
  opacity = 1,
}: {
  label: string;
  amount?: number;
  frame?: number;
  opacity?: number;
}) {
  return (
    <Card
      {...USR}
      w={400}
      font={30}
      color={colors.user}
      label={label}
      lines={["予想でいいので", "届く日を教えて"]}
      amount={amount}
      frame={frame}
      opacity={opacity}
    />
  );
}

export const RESP = { x: 1460, y: 800 };
export function Arrows({ draw = 0, drawUser = 0 }: { draw?: number; drawUser?: number }) {
  return (
    <g>
      <Arrow
        from={{ x: SYS.x, y: SYS.y + 80 }}
        to={{ x: RESP.x - 70, y: RESP.y - 90 }}
        color={colors.system}
        draw={draw}
        width={10}
      />
      <Arrow
        from={{ x: USR.x, y: USR.y + 80 }}
        to={{ x: RESP.x + 70, y: RESP.y - 90 }}
        color={colors.user}
        draw={drawUser}
        width={4}
      />
    </g>
  );
}
