// 文と動きの対応 (左にコード、右にメッセージの流れ)
// 0 「ループの間、SDK は、メッセージを順に届けます。」1 行目を明るくする。灰色のメッセージの札が 3 枚、上から順に出る。
// 1 「最後に届くのは、実行の終わりを知らせるメッセージです。」2 行目を明るくする。4 枚目の札 (ResultMessage) が出る。
// (用語「ResultMessage」の文は共通処理が重ねて出す。以降の番号は beats の添字)
// 2 「中には、実行がどう終わったかを表す subtype が入っています。」3 行目を明るくし subtype に紫の下線。札の subtype の行が出る。
// 3 「答えの result が入るのは、success のときだけです。」4 行目を明るくし result に青の下線。result の行が出る。
// 4 「回数の上限で止まると、error_max_turns になります。」subtype の値が error_max_turns に変わり、result の行が薄くなる。
// 5 「答えを読む前に、subtype が success かを確かめます。」3 行目を明るくし、札の subtype の行をピンクの枠で囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { MessageCard, RES, ResultCard, SUB } from "./lib/result";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "for await (const message of query(request)) {",
  '  if (message.type === "result") {',
  '    if (message.subtype === "success") {',
  "      show(message.result);",
  "    }",
  "  }",
  "}",
];

export default function ResultMessageScene({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.2, 3.6, 4.2, 3.6, 3.6, 3.8]);
  const failed = progress(at(4), 0.3, 0.5);
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={330}
        width={1000}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [3] },
          { at: beats[4].start, lines: [2, 3] },
          { at: beats[5].start, lines: [2] },
        ]}
        underlines={[
          { line: 2, text: "subtype", color: SUB, from: beats[2].start },
          { line: 3, text: "result", color: RES, from: beats[3].start },
        ]}
      />
      {[
        { key: "a1", label: "AssistantMessage" },
        { key: "u1", label: "UserMessage" },
        { key: "a2", label: "AssistantMessage" },
      ].map(({ key, label }, i) => (
        <MessageCard
          key={key}
          x={1440}
          y={225 + i * 90}
          label={label}
          amount={progress(at(0), 0.2 + i * 0.5, 0.4)}
        />
      ))}
      <ResultCard
        x={1440}
        y={530}
        amount={progress(at(1), 0, 0.4)}
        subtype={progress(at(2), 0.2, 0.4)}
        result={progress(at(3), 0.2, 0.4)}
        value={failed > 0.5 ? "error_max_turns" : "success"}
        failed={failed}
        frame={progress(at(5), 0.2, 0.3)}
      />
    </Stage>
  );
}
