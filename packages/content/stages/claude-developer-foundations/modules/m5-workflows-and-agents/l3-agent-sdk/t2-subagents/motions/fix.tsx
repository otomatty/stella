// 文と動きの対応 (左にコード、右に親の会話とサブエージェント)
// 0 「要る情報は、prompt に書いて渡します。」5 行目が書き換わり、青い紙片の文も変わる。
// 1 「注文番号と、決まった返金方法を書きます。」5 行目の O-42 と 元のカードへ に青の下線。
// 2 「これで、サブエージェントも、元のカードへの返金を案内できます。」枠の中に「返金は、元のカードへ戻します。」の札と緑の○が出る。
// 3 「親に戻るのは、サブエージェントの最後の報告だけです。」枠から親へ橙の矢印と「報告」の字が出る。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CallView, callCode } from "./lib/call";
import { colors } from "./lib/parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

export default function Fix({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.0, 3.2, 4.0, 3.6]);
  const rewritten = at(0) > 0.5;
  return (
    <Stage>
      <CodePane
        lines={callCode}
        x={24}
        y={330}
        width={1000}
        time={time}
        lit={[
          { at: beats[0].start, lines: [4] },
          { at: beats[1].start, lines: [4] },
          { at: beats[2].start, lines: [0, 1, 2, 3, 4] },
          { at: beats[3].start, lines: [0, 6] },
        ]}
        swaps={[
          {
            line: 4,
            to: '    prompt: "O-42 の返品案内。返金は元のカードへ。",',
            at: beats[0].start + 0.4,
          },
        ]}
        underlines={[
          { line: 4, text: "O-42", color: colors.app, from: beats[1].start },
          { line: 4, text: "元のカードへ", color: colors.app, from: beats[1].start },
        ]}
      />
      <CallView
        cards={1}
        slip={1}
        slipLines={
          rewritten
            ? ["O-42 の返品案内。", "返金は元のカードへ。"]
            : ["返品の案内文を", "書いてください。"]
        }
        block={1}
        reply={progress(at(2), 0.2, 0.4)}
        replyText="返金は、元のカードへ戻します。"
        replyOk={progress(at(2), 0.8, 0.3)}
        report={progress(at(3), 0.2, 0.6)}
      />
    </Stage>
  );
}
