// 文と動きの対応 (左に Claude API、右に移行先の Amazon Bedrock)
// 0 「書店の注文サポートは、いま Claude API で動いています。」左の青い枠 (Claude API) が出る。
// 1 「夜間の分類には、Message Batches API を使います。」枠の中にだいだいの札。
// 2 「返品の規約の PDF には、Files API を使います。」枠の中に青の札。
// 3 「会社の決まりで、bedrock-runtime に移したいと思います。」右に紫の枠 (Amazon Bedrock) が出て、左から矢印。
// 4 「移す前に、何を確かめればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  Arrow,
  colors,
  MONO,
  Pill,
  progress,
  QuestionMark,
  Stage,
  useBeats,
} from "./lib/kit";

export default function Move({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.4, 3.4, 3.8, 1.6]);
  return (
    <Stage>
      <Appear x={420} y={520} amount={progress(at(0), 0, 0.5)}>
        <rect
          x={-340}
          y={-240}
          width={680}
          height={480}
          rx={26}
          fill="none"
          stroke={colors.blue}
          strokeWidth={7}
        />
        <text y={-170} textAnchor="middle" fontSize={44} fontWeight={700} fill={colors.blue}>
          Claude API
        </text>
      </Appear>
      <Pill
        x={420}
        y={500}
        text="Message Batches API"
        color={colors.amber}
        solid
        font={32}
        amount={progress(at(1), 0.2, 0.4)}
      />
      <Pill
        x={420}
        y={640}
        text="Files API"
        color={colors.blue}
        solid
        font={32}
        amount={progress(at(2), 0.2, 0.4)}
      />
      <Arrow
        from={{ x: 790, y: 520 }}
        to={{ x: 1090, y: 520 }}
        color={colors.ink}
        draw={progress(at(3), 0.2, 0.6)}
      />
      <Appear x={1500} y={520} amount={progress(at(3), 0.5, 0.5)}>
        <rect
          x={-340}
          y={-240}
          width={680}
          height={480}
          rx={26}
          fill="none"
          stroke={colors.violet}
          strokeWidth={7}
        />
        <text y={-170} textAnchor="middle" fontSize={44} fontWeight={700} fill={colors.violet}>
          Amazon Bedrock
        </text>
        <text
          y={-110}
          textAnchor="middle"
          fontSize={32}
          fontWeight={600}
          fontFamily={MONO}
          fill={colors.ink}
        >
          bedrock-runtime
        </text>
      </Appear>
      <QuestionMark x={1500} y={600} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
