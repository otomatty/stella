// 文と動きの対応 (左にコード、右に実行の結果)
// 0 「実際に動かすと、Edit は実行されました。」右に「Edit 注文の記録」の行と赤の「実行」札。
// 1 「フックの例外だけでは、呼び出しは止まりません。」コード 4 行目を明るくし、Edit の行をピンクの枠で囲む。
// 2 「アプリには、hook_callback_failed の警告が届くだけです。」警告の行が出る。
// 3 「承認を確かめられないまま、編集が通ってしまいました。」右下の記録が「書き換わった」。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { PANE, registered, violet } from "./lib/code-lines";
import { colors, LogRow, RecordCard } from "./lib/parts";
import { Stage, progress, useBeats } from "./lib/shared";

export default function RunDefault({ beats }: MotionProps) {
  const at = useBeats(beats, [2.8, 3.2, 3.8, 3.8]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <CodePane
        lines={registered}
        {...PANE}
        time={time}
        lit={[
          { at: beats[1].start, lines: [3] },
          { at: beats[2].start, lines: [3] },
        ]}
        underlines={[{ line: 3, text: "checkApproval", color: violet, from: beats[1].start }]}
      />
      <LogRow
        y={300}
        text="Edit  注文の記録"
        tag="実行"
        tagColor={colors.deny}
        amount={progress(at(0), 0.2, 0.4)}
        frame={progress(at(1), 0.4, 0.3) * (1 - progress(at(2), 0, 0.3))}
      />
      <LogRow
        y={420}
        text="hook_callback_failed"
        tag="警告"
        tagColor={colors.hook}
        amount={progress(at(2), 0.3, 0.4)}
      />
      <RecordCard
        x={1700}
        y={740}
        amount={progress(at(3), 0, 0.4)}
        changed={progress(at(3), 0.3, 0.4)}
      />
    </Stage>
  );
}
