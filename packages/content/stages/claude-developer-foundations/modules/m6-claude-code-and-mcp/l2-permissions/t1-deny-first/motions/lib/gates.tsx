import { colors, MONO, Cross, Check, Tag } from "./parts";
import { Appear } from "./shared";

export const GATE = { cx: 1500, w: 700, top: 215, h: 150, step: 210 };
export const gateY = (i: number) => GATE.top + i * GATE.step + GATE.h / 2;
export const TRACK_X = 1110;

const kinds = [
  { label: "拒否", color: colors.deny },
  { label: "確認", color: colors.ask },
  { label: "許可", color: colors.allow },
] as const;

/** 判定の順に並べた 3 つの段。上から 拒否・確認・許可。 */
export function Gates({
  rules,
  swapTo,
  swap = 0,
  amounts = [1, 1, 1],
  focus = [0, 0, 0],
  dim = [0, 0, 0],
  link = 0,
  cx = GATE.cx,
  w = GATE.w,
}: {
  rules: readonly [string, string, string];
  swapTo?: readonly [string, string, string];
  swap?: number;
  amounts?: readonly number[];
  focus?: readonly number[];
  dim?: readonly number[];
  /** 段と段をつなぐ矢印を引く量。 */
  link?: number;
  cx?: number;
  w?: number;
}) {
  const left = cx - w / 2;
  return (
    <g>
      {kinds.map((kind, i) => {
        const y = GATE.top + i * GATE.step;
        const text = (rule: string, opacity: number) =>
          rule ? (
            <text
              x={left + 150}
              y={y + GATE.h / 2 + 9}
              fontFamily={MONO}
              fontSize={26}
              fontWeight={600}
              fill={colors.ink}
              opacity={opacity}
            >
              {rule}
            </text>
          ) : (
            <text
              x={left + 150}
              y={y + GATE.h / 2 + 9}
              fontSize={26}
              fill="#8A8A94"
              opacity={opacity}
            >
              ルールなし
            </text>
          );
        return (
          <Appear
            key={kind.label}
            x={cx}
            y={y + GATE.h / 2}
            amount={amounts[i]}
            opacity={1 - 0.6 * dim[i]}
          >
            <g transform={`translate(${-cx} ${-(y + GATE.h / 2)})`}>
              <rect
                x={left}
                y={y}
                width={w}
                height={GATE.h}
                rx={20}
                fill="white"
                stroke={kind.color}
                strokeWidth={5}
              />
              <path
                d={`M ${left + 20} ${y} H ${left + 120} V ${y + GATE.h} H ${left + 20} A 20 20 0 0 1 ${left} ${y + GATE.h - 20} V ${y + 20} A 20 20 0 0 1 ${left + 20} ${y} Z`}
                fill={kind.color}
              />
              <text
                x={left + 60}
                y={y + GATE.h / 2 + 12}
                textAnchor="middle"
                fontSize={34}
                fontWeight={600}
                fill="white"
              >
                {kind.label}
              </text>
              {text(rules[i], swapTo ? 1 - swap : 1)}
              {swapTo ? text(swapTo[i], swap) : null}
              <rect
                x={left - 5}
                y={y - 5}
                width={w + 10}
                height={GATE.h + 10}
                rx={24}
                fill="none"
                stroke={colors.accent}
                strokeWidth={5}
                opacity={focus[i]}
              />
            </g>
          </Appear>
        );
      })}
      {[0, 1].map((i) => (
        <g
          key={i}
          opacity={link}
          stroke="#8A8A94"
          strokeWidth={5}
          strokeLinecap="round"
          fill="none"
        >
          <path
            d={`M ${cx} ${GATE.top + i * GATE.step + GATE.h + 6} V ${GATE.top + (i + 1) * GATE.step - 14}`}
          />
          <path
            d={`M ${cx - 12} ${GATE.top + (i + 1) * GATE.step - 24} L ${cx} ${GATE.top + (i + 1) * GATE.step - 8} L ${cx + 12} ${GATE.top + (i + 1) * GATE.step - 24}`}
          />
        </g>
      ))}
    </g>
  );
}

/** 呼び出しの印。左の線を下りて、段で止まる。 */
export function Token({
  y,
  state,
  amount = 1,
  x = TRACK_X,
}: {
  y: number;
  state: "run" | "deny" | "ask" | "ok";
  amount?: number;
  x?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      {state === "run" ? <circle r={20} fill={colors.ink} /> : null}
      {state === "deny" ? <Cross size={24} /> : null}
      {state === "ok" ? <Check size={24} /> : null}
      {state === "ask" ? (
        <g>
          <circle r={26} fill={colors.ask} />
          <text y={12} textAnchor="middle" fontSize={36} fontWeight={600} fill="white">
            ?
          </text>
        </g>
      ) : null}
    </Appear>
  );
}

export function CommandTag({
  text,
  amount = 1,
  x = GATE.cx,
  y = 100,
  focus = 0,
}: {
  text: string;
  amount?: number;
  x?: number;
  y?: number;
  focus?: number;
}) {
  return <Tag text={text} mono font={28} amount={amount} x={x} y={y} focus={focus} />;
}
