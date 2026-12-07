import { Img } from "remotion";
import customer from "../../assets/art/customer.png";
import robot from "../../assets/art/robot.png";

/** お客様の絵。原点は絵の中心。 */
export function Customer({ size = 520 }: { size?: number }) {
  return (
    <foreignObject x={-size / 2} y={-size / 2} width={size} height={size}>
      <Img src={customer} alt="" style={{ display: "block", width: size, height: size }} />
    </foreignObject>
  );
}

/** Claude (ロボット) の絵。原点は絵の中心。 */
export function Robot({ size = 420 }: { size?: number }) {
  return (
    <foreignObject x={-size / 2} y={-size / 2} width={size} height={size}>
      <Img src={robot} alt="" style={{ display: "block", width: size, height: size }} />
    </foreignObject>
  );
}
