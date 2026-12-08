// 文と動きの対応 (quiz と同じ配置。選択肢に○と✕)
// 0 「答えは A です。」A に緑の○。
// 1 「評価のセットをそろえれば、指示の違いだけを比べられます。」2 枚の記録の評価のセットの札をピンクの枠で囲む (実行 42 は orders-v4 のまま)。
// 2 「B は、別の評価のセットで直しても、前と比べられません。」B に ✕。
// 3 「C は、評価のセットが違うので、指示のせいとは言えません。」C に ✕。
// 4 「同じ条件で比べてから、落ちた件を調べます。」下に「同じ条件で比べる」の札が出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices, Runs } from "./lib/choices";
import { Card, colors } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Runs setRing={progress(at(1), 0, 0.4) * (1 - progress(at(2), 0, 0.3))} />
      <Choices
        answer={progress(at(0), 0, 0.4)}
        rejectB={progress(at(2), 0, 0.4)}
        rejectC={progress(at(3), 0, 0.4)}
      />
      <Card
        x={560}
        y={870}
        w={800}
        h={70}
        lines={["同じ条件で比べる"]}
        font={32}
        fill={colors.soft}
        amount={progress(at(4), 0, 0.45)}
      />
    </Stage>
  );
}
