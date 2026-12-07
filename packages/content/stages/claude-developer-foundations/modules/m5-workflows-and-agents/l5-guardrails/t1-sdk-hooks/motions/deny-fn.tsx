// 文と動きの対応 (左にコード、右に呼び出しの流れ)
// (用語「フック」の文は共通処理が出す。以降の番号は beats の添字)
// 0 「呼び出しの直前に動くのが、PreToolUse です。」右に青の「Edit の呼び出し」札と紫のフックの箱。札から箱へ矢印。コード 3 行目を明るく。
// 1 「フックは、結果として許可か拒否を返します。」コード 2 行目を明るく。箱をピンクの枠で囲む。
// 2 「ここでは、permissionDecision に deny を返します。」4 行目を明るくし deny に赤の下線。
// 3 「理由は、permissionDecisionReason に書きます。」5 行目を明るくする。
// 4 「deny が返ると、Edit は実行されません。」箱からツールへの矢印に ✕。ツールの箱が薄くなる。
// 5 「注文の記録は、書き換えられないままです。」右下の orders.json に「変わらない」。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { denyFn, PANE, red } from "./lib/code-lines";
import { Arrow, Chip, colors, Cross, HookBox, RecordCard, ToolBox } from "./lib/parts";
import { Stage, progress, useBeats } from "./lib/shared";

export default function DenyFn({ beats }: MotionProps) {
  const at = useBeats(beats, [3.0, 3.0, 3.4, 3.0, 3.0, 2.6]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <CodePane
        lines={denyFn}
        {...PANE}
        y={330}
        time={time}
        lit={[
          { at: beats[0].start, lines: [2] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [4] },
          { at: beats[4].start, lines: [3] },
          { at: beats[5].start, lines: [0, 1, 2, 3, 4, 5, 6] },
        ]}
        underlines={[{ line: 3, text: "deny", color: red, from: beats[2].start }]}
      />
      <Chip
        x={1470}
        y={230}
        text="Edit の呼び出し"
        color={colors.call}
        solid
        amount={progress(at(0), 0, 0.4)}
      />
      <HookBox
        x={1470}
        y={520}
        amount={progress(at(0), 0.5, 0.4)}
        frame={progress(at(1), 0, 0.3) * (1 - progress(at(2), 0, 0.3))}
      />
      <Arrow
        from={{ x: 1470, y: 290 }}
        to={{ x: 1470, y: 430 }}
        color={colors.call}
        draw={progress(at(0), 1.1, 0.5)}
      />
      <ToolBox
        x={1300}
        y={830}
        text="Edit"
        width={300}
        amount={progress(at(4), 0, 0.4)}
        dim={progress(at(4), 1.6, 0.4)}
      />
      <Arrow
        from={{ x: 1440, y: 600 }}
        to={{ x: 1330, y: 750 }}
        color={colors.deny}
        draw={progress(at(4), 0.4, 0.5)}
      />
      <Cross x={1385} y={675} amount={progress(at(4), 1.0, 0.4)} size={16} />
      <RecordCard
        x={1730}
        y={830}
        amount={progress(at(5), 0, 0.4)}
        safe={progress(at(5), 0.3, 0.4)}
      />
    </Stage>
  );
}
