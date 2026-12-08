// 文と動きの対応 (左に利用者、右に Claude の席)
// 0 「利用者が、品番 P-12 の在庫を聞きました。」スマホに青い吹き出し。
// 1 「注文サポートが在庫を照会すると、品番が無効と返ってきました。」在庫の照会の札に、赤い「品番が無効」。
// 2 「すると、同じ照会が、もう一度、もう一度と続いています。」同じ札が 2 枚、3 枚と下に続き、「⋮」が出る。
// 3 「この繰り返しを、途中で止めたいと思います。」札の並びをピンクの枠で囲む。
// 4 「どうすればよいでしょうか。」ピンクの「?」。
import { useCurrentFrame, useVideoConfig } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Dots } from "./lib/attempts";
import { ClaudeDesk, colors, Frame, Learner, QuestionMark, TABLE_Y } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

function LookupCard({ y, amount, error }: { y: number; amount: number; error: number }) {
  return (
    <Appear x={1040} y={y} amount={amount}>
      <rect
        x={-150}
        y={-56}
        width={300}
        height={112}
        rx={18}
        fill="white"
        stroke={colors.ink}
        strokeWidth={5}
      />
      <text x={-126} y={-6} fontSize={30} fontWeight={600} fill={colors.ink}>
        在庫の照会
      </text>
      <g opacity={error}>
        <text x={-126} y={32} fontSize={26} fontWeight={600} fill={colors.error}>
          品番が無効
        </text>
        <path
          d="M 96 -4 L 124 24 M 124 -4 L 96 24"
          stroke={colors.error}
          strokeWidth={7}
          strokeLinecap="round"
        />
      </g>
    </Appear>
  );
}

export default function Want({ beats }: MotionProps) {
  const at = useBeats(beats, [2.6, 3.8, 3.6, 3.0, 1.6]);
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
        <ClaudeDesk time={time} reading={progress(at(1), 0, 0.5)} />
      </Appear>
      <LookupCard y={250} amount={progress(at(1), 0.3, 0.4)} error={progress(at(1), 1.6, 0.3)} />
      <LookupCard y={390} amount={progress(at(2), 0.3, 0.4)} error={progress(at(2), 0.7, 0.3)} />
      <LookupCard y={530} amount={progress(at(2), 1.3, 0.4)} error={progress(at(2), 1.7, 0.3)} />
      <Dots x={1040} y={650} amount={progress(at(2), 2.3, 0.4)} />
      <Frame
        x={868}
        y={170}
        width={344}
        height={540}
        amount={progress(at(3), 0.2, 0.3) * (1 - progress(at(4), 0, 0.3))}
      />
      <QuestionMark x={770} y={330} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
