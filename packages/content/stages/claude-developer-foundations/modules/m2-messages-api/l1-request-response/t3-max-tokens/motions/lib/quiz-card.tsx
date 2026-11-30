import { colors } from "./objects";
import { Appear } from "./shared";

const PHONE = { x: 160, y: 180, w: 620, h: 720 };
const CX = PHONE.x + PHONE.w / 2;
const CY = PHONE.y + PHONE.h / 2;
const SCREEN = { x: 176, y: 214, w: 588, h: 664 };

const user = {
  lines: ["返品のしかたを", "教えてください"],
  x: 448,
  y: 272,
  w: 296,
  h: 128,
};
const asst = {
  lines: ["返品は、注文履歴の", "画面から申し込めます。", "届いた日から"],
  x: 200,
  y: 428,
  w: 420,
  h: 184,
};

function place(x: number, y: number, compact: number) {
  const scale = 1 - compact * 0.28;
  const dy = -compact * 10;
  return {
    x: CX + (x - CX) * scale,
    y: PHONE.y + dy + (y - PHONE.y) * scale,
  };
}

function Bubble({
  x,
  y,
  w,
  h,
  lines,
  fill,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  lines: readonly string[];
  fill: string;
}) {
  const step = 42;
  const block = lines.length * step;
  const top = y + (h - block) / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={18} fill={fill} />
      {lines.map((line, row) => (
        <text
          key={line}
          x={x + w / 2}
          y={top + step * row + 30}
          textAnchor="middle"
          fontSize={32}
          fontWeight={600}
          fill="white"
        >
          {line}
        </text>
      ))}
    </g>
  );
}

function Tag({ x, y, text, amount }: { x: number; y: number; text: string; amount: number }) {
  const glyphs = Array.from(text).reduce(
    (sum, char) => sum + (/[\x20-\x7e]/u.test(char) ? 0.6 : 1),
    0,
  );
  const width = glyphs * 22 + 28;
  return (
    <Appear x={x + width / 2} y={y} amount={amount}>
      <rect x={-width / 2} y={-20} width={width} height={40} rx={10} fill="white" />
      <text y={7} textAnchor="middle" fontSize={22} fill={colors.ink}>
        {text}
      </text>
    </Appear>
  );
}

/** 場面1のスマホ画面だけ。解答では上へ縮め、吹き出しの横に札を足す。 */
export function QuizCard({
  amount = 1,
  compact = 0,
  cut = 0,
  inputTag = 0,
  outputTag = 0,
}: {
  amount?: number;
  compact?: number;
  cut?: number;
  inputTag?: number;
  outputTag?: number;
}) {
  const scale = 1 - compact * 0.28;
  const dy = -compact * 10;
  const cutX = asst.x + asst.w - 18;
  const cutY = asst.y + asst.h - 58;
  const inputAt = place(PHONE.x + PHONE.w + 18, user.y + user.h / 2, compact);
  const outputAt = place(PHONE.x + PHONE.w + 18, asst.y + asst.h / 2, compact);
  return (
    <Appear x={CX} y={CY} amount={amount}>
      <g transform={`translate(${-CX} ${-CY})`}>
        <g
          transform={`translate(${CX} ${PHONE.y + dy}) scale(${scale}) translate(${-CX} ${-PHONE.y})`}
        >
          <text x={CX} y={152} textAnchor="middle" fontSize={26} fill={colors.ink}>
            注文サポートの返事
          </text>
          <rect x={PHONE.x} y={PHONE.y} width={PHONE.w} height={PHONE.h} rx={40} fill="#1A1A1E" />
          <rect x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={SCREEN.h} rx={26} fill="white" />
          <rect x={CX - 42} y={PHONE.y + 14} width={84} height={8} rx={4} fill="#3A3A42" />
          <Bubble {...user} fill={colors.user} />
          <Bubble {...asst} fill={colors.assistant} />
          <path
            d={`M ${cutX} ${cutY} V ${cutY + 36}`}
            stroke={colors.accent}
            strokeWidth={4}
            strokeLinecap="round"
          />
          <rect
            x={cutX - 12}
            y={cutY - 6}
            width={28}
            height={48}
            rx={6}
            fill="none"
            stroke={colors.accent}
            strokeWidth={3}
            opacity={cut}
          />
        </g>
        <Tag x={inputAt.x} y={inputAt.y} text="入力" amount={inputTag} />
        <Tag x={outputAt.x} y={outputAt.y} text="出力の上限は別" amount={outputTag} />
      </g>
    </Appear>
  );
}
