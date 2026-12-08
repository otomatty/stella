// 文と動きの対応 (図だけ。3 つの崩れ方を左から並べる)
// 0 「記録の崩れ方で、欠けている設計を分けられます。」3 列の見出しとトレースが順に出る。
// 1 「結果が足りないなら、結果の返し方を直します。」左の列をピンクの枠で囲み、下に「結果の返し方」の札。
// 2 「同じ呼び出しが続くなら、止まる条件と上限を足します。」中の列を囲み、下に「止まる条件と上限」の札。
// 3 「古い結果で入力が増えるなら、コンテキストの編集で外します。」右の列を囲み、下に「コンテキストの編集」の札。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, colors, Frame, MONO } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { IdTag, TraceRow } from "./lib/trace";

const XS = [340, 960, 1580];
const W = 520;

function Header({ x, text, amount }: { x: number; text: string; amount: number }) {
  return (
    <Appear x={x} y={170} amount={amount}>
      <text textAnchor="middle" fontSize={34} fontWeight={700} fill={colors.ink}>
        {text}
      </text>
    </Appear>
  );
}

function Missing({ x, amount }: { x: number; amount: number }) {
  return (
    <g>
      <TraceRow x={x} y={330} w={W} label="" amount={amount}>
        <IdTag x={-100} y={0} text="toolu_01" color={colors.a} w={180} />
        <IdTag x={100} y={0} text="toolu_02" color={colors.b} w={180} />
      </TraceRow>
      <TraceRow x={x} y={510} w={W} label="" amount={amount}>
        <IdTag x={-100} y={0} text="toolu_01" color={colors.a} w={180} />
        <IdTag x={100} y={0} text="toolu_02" color={colors.b} w={180} dashed />
      </TraceRow>
    </g>
  );
}

function Repeat({ x, amount }: { x: number; amount: number }) {
  return (
    <g>
      {[290, 415, 540, 665].map((y, i) => (
        <TraceRow key={y} x={x} y={y} w={W} label="" amount={amount} opacity={1 - i * 0.1}>
          <g>
            <Chip x={-110} y={0} text="tool_use" color={colors.ink} font={26} mono />
            <Chip x={110} y={0} text="is_error" color={colors.error} solid font={26} mono />
          </g>
        </TraceRow>
      ))}
      <Appear x={x} y={790} amount={amount}>
        <text textAnchor="middle" fontSize={56} fontWeight={700} fill={colors.ink}>
          ⋮
        </text>
      </Appear>
    </g>
  );
}

function Growing({ x, amount }: { x: number; amount: number }) {
  return (
    <Appear x={x} y={500} amount={amount}>
      <rect
        x={-190}
        y={-260}
        width={380}
        height={56}
        rx={12}
        fill="white"
        stroke={colors.gray}
        strokeWidth={5}
      />
      <text y={-221} textAnchor="middle" fontSize={26} fill={colors.ink}>
        会話と指示
      </text>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={-190} y={-190 + i * 110} width={380} height={100} rx={12} fill={colors.gray} />
          <text
            y={-190 + i * 110 + 62}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize={28}
            fontWeight={600}
            fill={colors.ink}
          >
            tool_result
          </text>
        </g>
      ))}
    </Appear>
  );
}

export default function Kinds({ beats }: MotionProps) {
  const at = useBeats(beats, [2.4, 3.0, 3.6, 4.0]);
  const heads = ["結果が足りない", "同じ呼び出しが続く", "古い結果で入力が増える"];
  const designs = ["結果の返し方", "止まる条件と上限", "コンテキストの編集"];
  const frames = [1, 2, 3].map((n) => {
    const start = progress(at(n), 0, 0.3);
    const end = n < 3 ? progress(at(n + 1), 0, 0.3) : 0;
    return start * (1 - end);
  });
  return (
    <Stage>
      {XS.map((x, i) => (
        <Header key={x} x={x} text={heads[i]} amount={progress(at(0), i * 0.5, 0.4)} />
      ))}
      <Missing x={XS[0]} amount={progress(at(0), 0.2, 0.4)} />
      <Repeat x={XS[1]} amount={progress(at(0), 0.7, 0.4)} />
      <Growing x={XS[2]} amount={progress(at(0), 1.2, 0.4)} />
      {XS.map((x, i) => (
        <g key={x}>
          <Frame x={x - 290} y={110} width={580} height={740} amount={frames[i]} />
          <Chip
            x={x}
            y={900}
            text={designs[i]}
            color={colors.accent}
            font={30}
            amount={progress(at(i + 1), 0.3, 0.4)}
          />
        </g>
      ))}
    </Stage>
  );
}
