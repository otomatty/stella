import { Img } from "remotion";
import customer from "../../assets/art/customer.png";
import robot from "../../assets/art/robot.png";
import { C } from "./diagram";
import { Appear } from "./shared";

const ART = 1024;
const SCALE = 1.04;
const customerX = 480 - ((164 + 859) / 2) * SCALE;
const customerY = 960 - 1023 * SCALE;
/** 元画像の白い画面 (398,540)〜(625,964) を表示座標へ移したもの。 */
const SCREEN = {
  x: customerX + 398 * SCALE,
  y: customerY + 540 * SCALE,
  width: (625 - 398) * SCALE,
};
const CX = SCREEN.x + SCREEN.width / 2;

function Art({ src, x, y, size }: { src: string; x: number; y: number; size: number }) {
  return (
    <foreignObject x={x} y={y} width={size} height={size}>
      <Img src={src} alt="" style={{ display: "block", width: size, height: size }} />
    </foreignObject>
  );
}

/** 利用者と、スマホの画面。問い合わせ (青) の文字は 2 行まで。 */
export function Learner({ ask = 0, lines = [] }: { ask?: number; lines?: string[] }) {
  return (
    <g>
      <Art src={customer} x={customerX} y={customerY} size={ART * SCALE} />
      <text
        x={CX}
        y={SCREEN.y + 30}
        textAnchor="middle"
        fontSize={20}
        fontWeight={600}
        fill={C.ink}
      >
        注文サポート
      </text>
      <Appear x={CX + 6} y={SCREEN.y + 84} amount={ask}>
        <rect x={-100} y={-34} width={200} height={68} rx={14} fill={C.blue} />
        {lines.map((line, i) => (
          <text
            key={line}
            y={(i - (lines.length - 1) / 2) * 24 + 7}
            textAnchor="middle"
            fontSize={19}
            fontWeight={600}
            fill="white"
          >
            {line}
          </text>
        ))}
      </Appear>
    </g>
  );
}

/** 原点は天板中央・上面 (1350, 780 に置く)。 */
export function ClaudeDesk({ time = 0 }: { time?: number }) {
  const scale = 0.9;
  const x = 150;
  const breath = Math.sin((time * Math.PI * 2) / 4) * 2.5;
  const size = ART * scale;
  return (
    <g>
      <g transform={`translate(${x} ${breath})`}>
        <Art src={robot} x={-size / 2} y={-785 * scale} size={size} />
      </g>
      <rect x={-476} y={20} width={952} height={122} rx={16} fill={C.gray} />
      <rect x={-500} width={1000} height={30} rx={15} fill={C.gray} />
      <text x={x} y={94} textAnchor="middle" fontSize={32} fontWeight={600} fill={C.violet}>
        Claude
      </text>
    </g>
  );
}

export function QuestionMark({ x, y, amount }: { x: number; y: number; amount: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <text textAnchor="middle" fontSize={190} fontWeight={700} fill={C.accent}>
        ?
      </text>
    </Appear>
  );
}
