import { C } from "./diagram";
import { Appear, progress } from "./shared";

export const X0 = 1200;
export const PER_SECOND = 82;
const ROW1 = 420;
const ROW2 = 540;

function Bar({
  y,
  x,
  seconds,
  text,
  color,
  amount,
}: {
  y: number;
  x: number;
  seconds: number;
  text: string;
  color: string;
  amount: number;
}) {
  const w = seconds * PER_SECOND;
  return (
    <Appear amount={amount}>
      <rect x={x} y={y - 40} width={w} height={80} rx={14} fill={color} />
      <text
        x={x + w / 2}
        y={y + 10}
        textAnchor="middle"
        fontSize={28}
        fontWeight={600}
        fill="white"
      >
        {text}
      </text>
    </Appear>
  );
}

/** 答えを作る (4 秒・青) と確認 (3 秒・紫) の棒。slide は確認の棒が右へずれた量 (0〜1)。 */
export function Bars({ show, slide = 0 }: { show: number; slide?: number }) {
  return (
    <g>
      <text x={X0} y={330} fontSize={26} fill={C.ink}>
        かかる時間
      </text>
      <Bar y={ROW1} x={X0} seconds={4} text="答えを作る 4 秒" color={C.blue} amount={show} />
      <Bar
        y={ROW2}
        x={X0 + 4 * PER_SECOND * slide}
        seconds={3}
        text="確認 3 秒"
        color={C.violet}
        amount={show}
      />
      <path
        d={`M ${X0} 620 L ${X0 + 7 * PER_SECOND} 620`}
        stroke={C.gray}
        strokeWidth={5}
        opacity={show}
      />
    </g>
  );
}

/** 全体の時間を示す括弧と文字。 */
export function Total({ seconds, amount }: { seconds: number; amount: number }) {
  const x2 = X0 + seconds * PER_SECOND;
  return (
    <Appear amount={amount}>
      <path
        d={`M ${X0} 670 L ${X0} 690 L ${x2} 690 L ${x2} 670`}
        fill="none"
        stroke={C.accent}
        strokeWidth={5}
        strokeLinejoin="round"
      />
      <text
        x={(X0 + x2) / 2}
        y={745}
        textAnchor="middle"
        fontSize={40}
        fontWeight={700}
        fill={C.accent}
      >
        {`全体で ${seconds} 秒`}
      </text>
    </Appear>
  );
}
