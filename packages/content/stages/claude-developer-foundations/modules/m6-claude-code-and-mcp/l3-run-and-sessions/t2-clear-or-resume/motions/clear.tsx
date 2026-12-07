// 文と動きの対応 (左にコード、右に会話の移り変わり)
// 0 「やりたいことには、会話を区切る操作を使います。」コードを明るく。青い会話の枠。
// 1 「いまの会話は、保存されます。」青い会話が「保存された会話」の棚へ移る。
// 2 「新しい会話は、空の状態から始まります。」紫の点線の空の会話。
// 3 「在庫の話は、新しい会話に残りません。」青い点線の「在庫の話」の札に ✕。
// 4 「利用ガイドの作業だけを、頼めます。」空の会話の中に紫の「利用ガイドを直す」。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chat } from "./lib/chat";
import { Chip, Cross, Panel, colors } from "./lib/parts";
import { progress, Stage, useBeats, useTime } from "./lib/shared";

export const lines = ["/clear"];

export default function Clear({ beats }: MotionProps) {
  const at = useBeats(beats);
  const time = useTime();
  const move = progress(at(1), 0.2, 0.8);
  const chatX = 640 + (1370 - 640) * move;
  return (
    <Stage>
      <CodePane
        lines={lines}
        x={24}
        y={420}
        width={460}
        fontSize={48}
        time={time}
        lit={[{ at: beats[0].start, lines: [0] }]}
        underlines={[{ line: 0, text: "/clear", color: colors.accent, from: beats[0].start }]}
      />
      <Panel
        x={1300}
        y={300}
        width={560}
        height={420}
        title="保存された会話"
        dashed
        amount={progress(at(1), 0, 0.4)}
      />
      <Chat
        x={chatX}
        y={340}
        w={380}
        h={320}
        title="在庫テストの調査"
        color={colors.blue}
        amount={progress(at(0), 0, 0.5)}
      />
      <Chat
        x={640}
        y={340}
        w={380}
        h={320}
        title="新しい会話"
        color={colors.violet}
        dashed
        bubbles={0}
        amount={progress(at(2), 0, 0.5)}
      />
      <Chip
        x={830}
        y={760}
        text="在庫の話"
        color={colors.blue}
        dashed
        font={36}
        amount={progress(at(3), 0, 0.4)}
      />
      <Cross x={1010} y={760} amount={progress(at(3), 0.3, 0.3)} />
      <Chip
        x={830}
        y={540}
        text="利用ガイドを直す"
        color={colors.violet}
        solid
        font={30}
        amount={progress(at(4), 0, 0.4)}
      />
    </Stage>
  );
}
