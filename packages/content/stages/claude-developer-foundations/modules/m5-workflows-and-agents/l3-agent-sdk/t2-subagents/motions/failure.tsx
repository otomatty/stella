// 文と動きの対応 (左にコード、右に親の会話とサブエージェント)
// 0 「親のエージェントは、Agent ツールで、案内文の担当を呼びます。」1〜4 行目を明るくする。親の会話の札 2 枚と、橙の枠 letter-writer が出る。
// 1 「渡したのは、prompt の文字列だけです。」5 行目を明るくし prompt に青の下線。青い紙片が出て、枠へ矢印。
// 2 「親の会話は、サブエージェントに渡りません。」会話の札が薄くなり、灰色の矢印に赤い ✕ が付く。
// 3 「案内文の担当は、O-42 も、元のカードへの返金も知りません。」枠をピンクで囲む。
// 4 「そのため、返金方法を、商品券と書いてしまいました。」枠の中に「返金は、商品券でお返しします。」の札が出て、赤い ✕ が付く。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CallView, callCode } from "./lib/call";
import { colors } from "./lib/parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

export default function Failure({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [4.2, 3.0, 3.2, 4.2, 4.0]);
  return (
    <Stage>
      <CodePane
        lines={callCode}
        x={24}
        y={330}
        width={1000}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1, 2, 3] },
          { at: beats[1].start, lines: [4] },
          { at: beats[2].start, lines: [4] },
          { at: beats[3].start, lines: [4] },
          { at: beats[4].start, lines: [4] },
        ]}
        underlines={[
          { line: 1, text: "Agent", color: colors.claude, from: beats[0].start },
          { line: 4, text: "prompt", color: colors.app, from: beats[1].start },
        ]}
      />
      <CallView
        cards={progress(at(0), 0.4, 0.4)}
        slip={progress(at(1), 0.2, 0.5)}
        block={progress(at(2), 0.2, 0.5)}
        frame={progress(at(3), 0.2, 0.3) * (1 - progress(at(4), 0, 0.2))}
        reply={progress(at(4), 0.3, 0.4)}
        replyText="返金は、商品券でお返しします。"
        replyCross={progress(at(4), 1.2, 0.3)}
      />
    </Stage>
  );
}
