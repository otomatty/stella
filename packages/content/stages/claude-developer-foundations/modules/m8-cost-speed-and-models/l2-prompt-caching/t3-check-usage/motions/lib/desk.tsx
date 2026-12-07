import { Img } from "remotion";
import robot from "../../assets/art/robot.png";
import { colors } from "./parts";

/** 机の上の応答係 (ロボット)。原点は天板中央の上面。 */
export function Desk({ width = 640 }: { width?: number }) {
  const scale = 0.9;
  const size = 1024 * scale;
  return (
    <g>
      <foreignObject x={-size / 2} y={-785 * scale} width={size} height={size}>
        <Img src={robot} alt="" style={{ display: "block", width: size, height: size }} />
      </foreignObject>
      <rect x={-width / 2 + 24} y={20} width={width - 48} height={122} rx={16} fill={colors.gray} />
      <rect x={-width / 2} width={width} height={30} rx={15} fill={colors.gray} />
      <text y={94} textAnchor="middle" fontSize={32} fontWeight={600} fill={colors.muted}>
        Claude
      </text>
    </g>
  );
}
