import type { ReactNode } from "react";
import { Img } from "remotion";
import customer from "../../assets/art/customer.png";
import { Appear, T, colors } from "./kit";

const ART = 1024;
const SCALE = 1.04;
const customerX = 480 - ((164 + 859) / 2) * SCALE;
const customerY = 960 - 1023 * SCALE;
/** 元画像の白い画面 (398,540)〜(625,964) を表示座標へ移したもの。指に掛からない y は 500〜640。 */
export const SCREEN = {
  x: customerX + 398 * SCALE,
  y: customerY + 540 * SCALE,
  width: (625 - 398) * SCALE,
  height: (964 - 540) * SCALE,
};
export const SCREEN_CX = SCREEN.x + SCREEN.width / 2;

/** 利用者とスマホの画面。children はスマホの画面の上に重ねる。 */
export function Customer({
  ask = 0,
  label = "注文サポート",
  children,
}: {
  ask?: number;
  label?: string;
  children?: ReactNode;
}) {
  return (
    <g>
      <foreignObject x={customerX} y={customerY} width={ART * SCALE} height={ART * SCALE}>
        <Img
          src={customer}
          alt=""
          style={{ display: "block", width: ART * SCALE, height: ART * SCALE }}
        />
      </foreignObject>
      <T x={SCREEN_CX} y={SCREEN.y + 30} size={20} weight={600} anchor="middle">
        {label}
      </T>
      <Appear x={SCREEN_CX + 6} y={SCREEN.y + 80} amount={ask}>
        <rect x={-96} y={-30} width={192} height={60} rx={14} fill={colors.user} />
        <rect x={-72} y={-16} width={144} height={8} rx={4} fill="white" />
        <rect x={-72} y={2} width={100} height={8} rx={4} fill="white" />
      </Appear>
      {children}
    </g>
  );
}
