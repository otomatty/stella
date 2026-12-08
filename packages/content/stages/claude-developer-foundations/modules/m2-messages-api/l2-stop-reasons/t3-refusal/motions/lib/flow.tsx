import { colors } from "./parts";
import { Appear } from "./shared";

export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';

/** 応答の札。stop_reason は紫、content は青。 */
export function ResponseSheet({
  x,
  y,
  amount = 1,
  reason = 1,
  content = 1,
  frame = 0,
  frameRow = "content" as "content" | "reason",
}: {
  x: number;
  y: number;
  amount?: number;
  reason?: number;
  content?: number;
  frame?: number;
  frameRow?: "content" | "reason";
}) {
  const rowY = { reason: -20, content: 36 };
  return (
    <Appear x={x} y={y} amount={amount}>
      <text y={-96} textAnchor="middle" fontSize={30} fill={colors.ink}>
        届いた応答
      </text>
      <rect
        x={-290}
        y={-70}
        width={580}
        height={150}
        rx={18}
        fill="white"
        stroke={colors.gray}
        strokeWidth={5}
      />
      <g opacity={reason}>
        <text x={-262} y={rowY.reason + 10} fontFamily={MONO} fontSize={30} fill={colors.assistant}>
          {'stop_reason: "refusal"'}
        </text>
      </g>
      <g opacity={content}>
        <text x={-262} y={rowY.content + 10} fontFamily={MONO} fontSize={30} fill={colors.user}>
          {"content: []"}
        </text>
      </g>
      <rect
        x={-276}
        y={rowY[frameRow] - 22}
        width={552}
        height={56}
        rx={10}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={frame}
      />
    </Appear>
  );
}

/** 利用者の画面 (ここに表示する) を表す箱。 */
export function ScreenBox({
  x,
  y,
  amount = 1,
  empty = 0,
  text = "",
  frame = 0,
  s = 1,
}: {
  x: number;
  y: number;
  amount?: number;
  empty?: number;
  text?: string;
  frame?: number;
  s?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <g transform={`scale(${s})`}>
        <text y={-96} textAnchor="middle" fontSize={30} fill={colors.ink}>
          利用者の画面
        </text>
        <rect
          x={-170}
          y={-72}
          width={340}
          height={150}
          rx={18}
          fill="white"
          stroke={colors.ink}
          strokeWidth={5}
        />
        <rect
          x={-140}
          y={-42}
          width={280}
          height={90}
          rx={10}
          fill="none"
          stroke={colors.gray}
          strokeWidth={4}
          strokeDasharray="8 8"
          opacity={empty}
        />
        <text
          y={14}
          textAnchor="middle"
          fontSize={26}
          fontWeight={600}
          fill={colors.ink}
          opacity={text ? 1 : 0}
        >
          {text}
        </text>
        <rect
          x={-180}
          y={-82}
          width={360}
          height={170}
          rx={22}
          fill="none"
          stroke={colors.accent}
          strokeWidth={4}
          opacity={frame}
        />
      </g>
    </Appear>
  );
}

export function ErrorBox({
  x,
  y,
  amount = 1,
  idle = 0,
  s = 1,
  frame = 0,
}: {
  x: number;
  y: number;
  amount?: number;
  idle?: number;
  s?: number;
  frame?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <g transform={`scale(${s})`}>
        <text y={-96} textAnchor="middle" fontSize={30} fill={colors.ink}>
          エラーの処理
        </text>
        <rect
          x={-170}
          y={-72}
          width={340}
          height={150}
          rx={18}
          fill={colors.error}
          opacity={1 - idle * 0.7}
        />
        <text
          y={12}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={30}
          fontWeight={600}
          fill="white"
        >
          showError
        </text>
        <rect
          x={-180}
          y={-82}
          width={360}
          height={170}
          rx={22}
          fill="none"
          stroke={colors.accent}
          strokeWidth={4}
          opacity={frame}
        />
      </g>
    </Appear>
  );
}

export function Arrow({
  from,
  to,
  color,
  draw = 1,
  width = 7,
}: {
  from: { x: number; y: number };
  to: { x: number; y: number };
  color: string;
  draw?: number;
  width?: number;
}) {
  const bend = (from.y + to.y) / 2;
  const d = `M ${from.x} ${from.y} C ${from.x} ${bend}, ${to.x} ${bend}, ${to.x} ${to.y - 14}`;
  const tip = `M ${to.x - 16} ${to.y - 30} L ${to.x} ${to.y - 8} L ${to.x + 16} ${to.y - 30}`;
  return (
    <g
      opacity={draw}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      stroke={color}
      strokeWidth={width}
    >
      <path d={d} />
      <path d={tip} />
    </g>
  );
}
