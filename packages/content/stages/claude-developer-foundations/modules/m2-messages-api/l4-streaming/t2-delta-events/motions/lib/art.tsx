import { Img } from "remotion";
import robot from "../../assets/art/robot.png";

function Art({ src, x, y, size }: { src: string; x: number; y: number; size: number }) {
  return (
    <foreignObject x={x} y={y} width={size} height={size}>
      <Img src={src} alt="" style={{ display: "block", width: size, height: size }} />
    </foreignObject>
  );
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
