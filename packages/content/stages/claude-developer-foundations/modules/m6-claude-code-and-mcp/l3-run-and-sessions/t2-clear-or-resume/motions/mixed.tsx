// 文と動きの対応 (左に在庫テストの調査の会話、右に利用ガイドの作業)
// 0 「注文サポートで、在庫テストの調査を終えました。」青い会話の枠。
// 1 「次は、利用ガイドを直す作業に移ります。」右上に紫の「利用ガイドを直す」の札。
// 2 「この作業は、在庫の話と関係がありません。」会話から札へ向かう矢印に ✕。
// 3 「在庫の話を持ち込まずに、利用ガイドの作業を始めたいと思います。」右に紫の点線の空の会話。
// 4 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chat } from "./lib/chat";
import { Arrow, Chip, Cross, QuestionMark, colors } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Mixed({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Chat
        x={130}
        y={300}
        w={560}
        h={480}
        title="在庫テストの調査"
        color={colors.blue}
        bubbles={5}
        amount={progress(at(0), 0, 0.5)}
      />
      <Chip
        x={1410}
        y={220}
        text="利用ガイドを直す"
        color={colors.violet}
        solid
        font={38}
        amount={progress(at(1), 0, 0.4)}
      />
      <Arrow
        from={{ x: 710, y: 540 }}
        to={{ x: 1110, y: 540 }}
        color={colors.gray}
        draw={progress(at(2), 0, 0.5)}
      />
      <Cross x={910} y={540} amount={progress(at(2), 0.5, 0.3)} size={26} />
      <Chat
        x={1130}
        y={300}
        w={560}
        h={480}
        title="利用ガイド"
        color={colors.violet}
        bubbles={0}
        dashed
        amount={progress(at(3), 0, 0.5)}
      />
      <QuestionMark x={910} y={400} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
