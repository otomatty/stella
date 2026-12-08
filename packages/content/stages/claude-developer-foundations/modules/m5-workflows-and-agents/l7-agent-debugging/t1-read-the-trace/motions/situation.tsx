// 文と動きの対応 (左に利用者、右に Claude の席)
// 0 「利用者が、品番 P-12 の在庫と価格を聞きました。」スマホに青い吹き出し。
// 1 「注文サポートは、在庫と価格を照会し、どちらも成功しました。」青と紫の照会の札が出て、緑のチェックが付く。
// 2 「ところが、次の送信で、API が 400 を返しました。」席の上に赤い「400」の札。
// 3 「この原因を、記録を読んで探したいと思います。」ノートがピンクの枠で出る。
// 4 「どこから読めばよいでしょうか。」ピンクの「?」。
import { useCurrentFrame, useVideoConfig } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Check,
  ClaudeDesk,
  Chip,
  colors,
  Frame,
  Learner,
  QuestionMark,
  TABLE_Y,
} from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

function ToolCard({
  y,
  text,
  color,
  amount,
  done,
}: {
  y: number;
  text: string;
  color: string;
  amount: number;
  done: number;
}) {
  return (
    <Appear x={1040} y={y} amount={amount}>
      <rect
        x={-150}
        y={-52}
        width={300}
        height={104}
        rx={18}
        fill="white"
        stroke={color}
        strokeWidth={6}
      />
      <text x={-24} y={11} textAnchor="middle" fontSize={32} fontWeight={600} fill={colors.ink}>
        {text}
      </text>
      <Check x={104} y={0} amount={done} />
    </Appear>
  );
}

function Notebook({ amount, frame }: { amount: number; frame: number }) {
  return (
    <Appear x={1040} y={650} amount={amount}>
      <rect
        x={-130}
        y={-90}
        width={260}
        height={180}
        rx={16}
        fill="white"
        stroke={colors.gray}
        strokeWidth={6}
      />
      <rect x={-130} y={-90} width={34} height={180} rx={16} fill={colors.gray} />
      {[-44, -8, 28].map((y) => (
        <rect key={y} x={-70} y={y} width={170} height={10} rx={5} fill={colors.gray} />
      ))}
      <circle cx={70} cy={50} r={34} fill="none" stroke={colors.b} strokeWidth={9} />
      <path d="M 94 76 L 128 112" stroke={colors.b} strokeWidth={11} strokeLinecap="round" />
      <Frame x={-146} y={-106} width={292} height={212} amount={frame} />
    </Appear>
  );
}

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 4.2, 3.0, 3.2, 1.6]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <Appear x={480} y={480} amount={progress(at(0), 0, 0.5)}>
        <g transform="translate(-480 -480)">
          <Learner ask={progress(at(0), 0.3, 0.4)} />
        </g>
      </Appear>
      <Appear x={1350} y={TABLE_Y} amount={progress(at(0), 0.2, 0.5)}>
        <ClaudeDesk time={time} reading={progress(at(3), 0, 0.5)} />
      </Appear>
      <ToolCard
        y={270}
        text="在庫の照会"
        color={colors.a}
        amount={progress(at(1), 0.1, 0.4)}
        done={progress(at(1), 1.2, 0.3)}
      />
      <ToolCard
        y={410}
        text="価格の照会"
        color={colors.b}
        amount={progress(at(1), 0.7, 0.4)}
        done={progress(at(1), 1.9, 0.3)}
      />
      <Chip
        x={1500}
        y={170}
        text="400"
        color={colors.error}
        solid
        font={44}
        amount={progress(at(2), 0.3, 0.4)}
      />
      <Notebook
        amount={progress(at(3), 0.1, 0.4)}
        frame={progress(at(3), 0.6, 0.3) * (1 - progress(at(4), 0, 0.3))}
      />
      <QuestionMark x={770} y={330} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
