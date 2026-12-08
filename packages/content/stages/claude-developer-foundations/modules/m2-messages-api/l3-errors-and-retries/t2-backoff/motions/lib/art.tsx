import { Img } from "remotion";
import customer from "../../assets/art/customer.png";
import robot from "../../assets/art/robot.png";

function Art({ src, x, y, size }: { src: string; x: number; y: number; size: number }) {
  return (
    <foreignObject x={x} y={y} width={size} height={size}>
      <Img src={src} alt="" style={{ display: "block", width: size, height: size }} />
    </foreignObject>
  );
}

/** 利用者。(cx, bottom) を足元の中央にして size 四方で描く。 */
export function Customer({
  cx,
  bottom,
  size = 620,
}: {
  cx: number;
  bottom: number;
  size?: number;
}) {
  return <Art src={customer} x={cx - size / 2} y={bottom - size * 0.999} size={size} />;
}

/** Claude のロボット。 */
export function Robot({
  cx,
  bottom,
  size = 620,
  bob = 0,
}: {
  cx: number;
  bottom: number;
  size?: number;
  bob?: number;
}) {
  return <Art src={robot} x={cx - size / 2} y={bottom - size * 0.792 + bob} size={size} />;
}
