import { Img } from "remotion";
import customer from "../../assets/art/customer.png";
import robot from "../../assets/art/robot.png";
import { colors } from "./parts";
import { Appear } from "./shared";

const ART = 1024;
const SCALE = 1.04;
const customerX = 480 - ((164 + 859) / 2) * SCALE;
const customerY = 960 - 1023 * SCALE;
/** 元画像の白い画面 (398,540)〜(625,964) を表示座標へ移したもの。 */
export const SCREEN = {
  x: customerX + 398 * SCALE,
  y: customerY + 540 * SCALE,
  width: (625 - 398) * SCALE,
  height: (964 - 540) * SCALE,
};
const CX = SCREEN.x + SCREEN.width / 2;
export const TABLE_Y = 780;

function Art({ src, x, y, size }: { src: string; x: number; y: number; size: number }) {
  return (
    <foreignObject x={x} y={y} width={size} height={size}>
      <Img src={src} alt="" style={{ display: "block", width: size, height: size }} />
    </foreignObject>
  );
}

/** 利用者と、スマホの画面 (指に掛からない y=500〜640 だけを使う)。 */
export function Learner({
  title = "注文サポート",
  ask = 0,
  note = 0,
  noteLines = [],
}: {
  title?: string;
  ask?: number;
  note?: number;
  noteLines?: readonly string[];
}) {
  return (
    <g>
      <Art src={customer} x={customerX} y={customerY} size={ART * SCALE} />
      <text
        x={CX}
        y={SCREEN.y + 30}
        textAnchor="middle"
        fontSize={20}
        fontWeight={600}
        fill={colors.ink}
      >
        {title}
      </text>
      <Appear x={CX + 6} y={SCREEN.y + 80} amount={ask}>
        <rect x={-96} y={-30} width={192} height={60} rx={14} fill={colors.user} />
        <rect x={-72} y={-16} width={144} height={8} rx={4} fill="white" />
        <rect x={-72} y={2} width={100} height={8} rx={4} fill="white" />
      </Appear>
      <Appear x={CX} y={SCREEN.y + 150} amount={note}>
        <rect
          x={-98}
          y={-33}
          width={196}
          height={66}
          rx={14}
          fill="white"
          stroke={colors.system}
          strokeWidth={3}
        />
        {noteLines.map((line, i) => (
          <text
            key={line}
            y={-4 + i * 23}
            textAnchor="middle"
            fontSize={16}
            fontWeight={600}
            fill={colors.ink}
          >
            {line}
          </text>
        ))}
      </Appear>
    </g>
  );
}

/** 原点は天板中央・上面。 */
export function ClaudeDesk({ time = 0, reading = 0 }: { time?: number; reading?: number }) {
  const scale = 0.9;
  const x = 150;
  const breath = Math.sin((time * Math.PI * 2) / 4) * 2.5 * (1 - reading);
  const tilt = reading * (-2 + Math.sin(time * 1.4) * 0.5);
  const size = ART * scale;
  return (
    <g>
      <g transform={`translate(${x} ${breath}) rotate(${tilt})`}>
        <Art src={robot} x={-size / 2} y={-785 * scale} size={size} />
      </g>
      <rect x={-476} y={20} width={952} height={122} rx={16} fill={colors.gray} />
      <rect x={-500} width={1000} height={30} rx={15} fill={colors.gray} />
      <text x={x} y={94} textAnchor="middle" fontSize={32} fontWeight={600} fill={colors.ink}>
        Claude
      </text>
    </g>
  );
}
