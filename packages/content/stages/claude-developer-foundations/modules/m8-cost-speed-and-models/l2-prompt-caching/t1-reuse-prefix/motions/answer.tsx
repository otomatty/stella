// 文と動きの対応 (左に 2 回の送信と期限の棒、右に選択肢)
// 0 「答えは B です。」B に緑の○。
// 1 「キャッシュの期限は、5 分です。」間の「10 分」が棒に替わり、満タンの棒をピンクの枠で囲む。
// 2 「その間に使われなかったので、期限が切れています。」棒が空まで縮み、2 回目の行に「書き込み」の札。
// 3 「A は、期限が切れているので違います。」A に ✕。
// 4 「C は、期限が切れると、前半を書き込み直すので違います。」C に ✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices, colors, Tile } from "./lib/parts";
import { choices } from "./lib/choices";
import { ExpiryBar } from "./lib/request";
import { progress, Stage, useBeats } from "./lib/shared";
import { Send, SEND_Y } from "./lib/timeline";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.4, 2.4, 3.4, 2.6, 3.8]);
  const bar = progress(at(1), 0, 0.4);
  const left = 1 - progress(at(2), 0.2, 1.4);
  return (
    <Stage>
      <Send y={SEND_Y[0]} time="12:00" question="返品の質問" amount={1} />
      <ExpiryBar
        x={160}
        y={520}
        w={720}
        left={left}
        amount={bar}
        focus={progress(at(1), 0.8, 0.3) * (1 - progress(at(2), 0, 0.3))}
      />
      <Send y={SEND_Y[1]} time="12:10" question="配送の質問" amount={1} />
      <Tile
        x={960}
        y={SEND_Y[1]}
        w={170}
        h={110}
        fill={colors.gray}
        lines={["書き込み"]}
        font={28}
        color={colors.ink}
        amount={progress(at(2), 1.6, 0.4)}
      />
      <Choices
        items={choices}
        correct={1}
        answer={progress(at(0), 0.1, 0.4)}
        rejects={[progress(at(3), 0, 0.4), 0, progress(at(4), 0, 0.4)]}
      />
    </Stage>
  );
}
