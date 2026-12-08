// 文と動きの対応 (実行する場所で 2 つに分ける図)
// 0 「実行する場所で、ツールを 2 つに分けられます。」左 (青、アプリが実行) と右 (紫、Anthropic が実行) の枠。
// 1 「自分で定義したツールは、アプリが実行します。」左に get_order_status の札。
// 2 「bash や text_editor も、実行するのはアプリです。」左に bash・text_editor の札が加わる。
// 3 「形を Anthropic が決めていても、実行はアプリです。」左の bash・text_editor をピンクの枠で囲む。
// 4 「web_search や code_execution は、Anthropic が実行します。」右に web_search・web_fetch・code_execution の札。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { colors, MONO } from "./lib/parts";

function Tag({
  x,
  y,
  text,
  color,
  amount,
}: {
  x: number;
  y: number;
  text: string;
  color: string;
  amount: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect x={-300} y={-42} width={600} height={84} rx={16} fill={color} />
      <text
        y={14}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize={38}
        fontWeight={600}
        fill="white"
      >
        {text}
      </text>
    </Appear>
  );
}

function Column({
  x,
  color,
  label,
  amount,
}: {
  x: number;
  color: string;
  label: string;
  amount: number;
}) {
  return (
    <g opacity={amount}>
      <rect
        x={x - 380}
        y={150}
        width={760}
        height={780}
        rx={30}
        fill="white"
        stroke={color}
        strokeWidth={6}
      />
      <text x={x} y={225} textAnchor="middle" fontSize={44} fontWeight={700} fill={color}>
        {label}
      </text>
    </g>
  );
}

export default function Sort({ beats }: MotionProps) {
  const at = useBeats(beats, [3.2, 3.2, 3.4, 3.4, 4.0]);
  return (
    <Stage>
      <Column x={500} color={colors.app} label="アプリが実行" amount={progress(at(0), 0.2, 0.5)} />
      <Column
        x={1420}
        color={colors.claude}
        label="Anthropic が実行"
        amount={progress(at(0), 0.6, 0.5)}
      />
      <Tag
        x={500}
        y={380}
        text="get_order_status"
        color={colors.app}
        amount={progress(at(1), 0.2, 0.4)}
      />
      <Tag x={500} y={540} text="bash" color={colors.app} amount={progress(at(2), 0.2, 0.4)} />
      <Tag
        x={500}
        y={700}
        text="text_editor"
        color={colors.app}
        amount={progress(at(2), 0.6, 0.4)}
      />
      <g opacity={progress(at(3), 0.2, 0.4)}>
        <rect
          x={180}
          y={480}
          width={640}
          height={290}
          rx={26}
          fill="none"
          stroke={colors.accent}
          strokeWidth={5}
        />
      </g>
      <Tag
        x={1420}
        y={380}
        text="web_search"
        color={colors.claude}
        amount={progress(at(4), 0.2, 0.4)}
      />
      <Tag
        x={1420}
        y={540}
        text="web_fetch"
        color={colors.claude}
        amount={progress(at(4), 0.6, 0.4)}
      />
      <Tag
        x={1420}
        y={700}
        text="code_execution"
        color={colors.claude}
        amount={progress(at(4), 1.0, 0.4)}
      />
    </Stage>
  );
}
