// 文と動きの対応 (左に 2 回の送信、右に選択肢)
// 0 「答えは C です。」C に緑の○。
// 1 「読み込みが入っているので、前半をキャッシュから使えています。」C をピンクの枠で囲む。
// 2 「A は、どちらも 0 なので、キャッシュされていません。」A に ✕。
// 3 「B は、書き込みが入っていて、読み込みがありません。」B に ✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { choices } from "./lib/choices";
import { Choices, Focus } from "./lib/parts";
import { Send, SEND_Y } from "./lib/sends";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.4, 4.0, 3.4, 3.8]);
  const ring = progress(at(1), 0.1, 0.4) * (1 - progress(at(2), 0, 0.3));
  return (
    <Stage>
      <Send
        y={SEND_Y[0]}
        time="12:00"
        question="返品の質問"
        amount={1}
        tag={{ text: "書き込み", amount: 1 }}
      />
      <Send y={SEND_Y[1]} time="12:02" question="配送の質問" amount={1} />
      <Focus x={1240} y={350 + 2 * 205 - 80} width={600} height={160} amount={ring} radius={24} />
      <Choices
        items={choices}
        correct={2}
        answer={progress(at(0), 0.1, 0.4)}
        rejects={[progress(at(2), 0, 0.4), progress(at(3), 0, 0.4), 0]}
      />
    </Stage>
  );
}
