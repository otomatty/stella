// 文と動きの対応 (左にコード、右に指示 → 回答 → 成功の基準の流れ。コードは 4 行の枠の中で書き換える)
// 0 「コードでは、指示は system に書いてあります。」system に青の下線。右に青い「指示」の札。
// 1 「S04 の回答は、「返品できます」だけでした。」紫の「回答」の札が出て、指示から矢印。
// 2 「成功の基準は、返品の期限を含めることです。」「成功の基準」の札と赤い ✕。
// 3 「指示は、返品を案内する、と書いただけでした。」3 行目を明るくし、指示の札をピンクの枠で囲む。
// 4 「期限を答えるよう、頼んでいなかったことが原因です。」3 行目と指示の札の強調を保つ。
// 5 「そこで、指示に、期限を含めることを書き足します。」3 行目と指示の札を書き換える。
// 6 「何を答えるのか、はっきり頼む指示になりました。」新しい指示の札をピンクの枠で囲む。
// 7 「S04 の回答にも、期限が入ります。」回答の札が期限つきに替わり、✕ が緑の ✓ に替わる。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Card, Check, colors, Cross } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";
import { useSeconds } from "./lib/time";

const LINES = ['system = """', "あなたは書店の注文サポートです。", "返品を案内する。", '"""'];
const X = 1100;
const W = 720;

export default function Trace({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const swap = progress(at(5), 0.1, 0.5);
  const reply = progress(at(7), 0, 0.5);
  const promptFocus = Math.max(progress(at(3), 0, 0.3) * (1 - swap), progress(at(6), 0, 0.3));
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={320}
        width={976}
        fontSize={40}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[3].start, lines: [2] },
          { at: beats[6].start, lines: [2] },
          { at: beats[7].start, lines: [] },
        ]}
        underlines={[
          {
            line: 0,
            text: "system",
            color: colors.prompt,
            from: beats[0].start,
            to: beats[1].start,
          },
        ]}
        swaps={[{ line: 2, to: "返品の案内には、規約にある期限を含める。", at: beats[5].start }]}
      />
      <g opacity={1 - swap}>
        <Card
          x={X}
          y={230}
          w={W}
          h={130}
          tag="指示"
          tagColor={colors.prompt}
          lines={["返品を案内する"]}
          amount={progress(at(0), 0.1, 0.45)}
          focus={promptFocus}
          fill="#DCE7FD"
        />
      </g>
      <g opacity={swap}>
        <Card
          x={X}
          y={230}
          w={W}
          h={130}
          tag="指示"
          tagColor={colors.prompt}
          lines={["規約にある期限を含める"]}
          focus={promptFocus}
          fill="#DCE7FD"
        />
      </g>
      <Arrow x={X + W / 2} y1={372} y2={470} amount={progress(at(1), 0, 0.4)} />
      <g opacity={1 - reply}>
        <Card
          x={X}
          y={490}
          w={W}
          h={130}
          tag="回答"
          tagColor={colors.answer}
          lines={["返品できます。"]}
          amount={progress(at(1), 0.2, 0.45)}
          fill="#EBDDF7"
        />
      </g>
      <g opacity={reply}>
        <Card
          x={X}
          y={490}
          w={W}
          h={130}
          tag="回答"
          tagColor={colors.answer}
          lines={["返品できます。期限は規約のとおりです。"]}
          font={30}
          fill="#EBDDF7"
        />
      </g>
      <Arrow x={X + W / 2} y1={632} y2={730} amount={progress(at(2), 0, 0.4)} />
      <Card
        x={X}
        y={750}
        w={W}
        h={130}
        tag="成功の基準"
        tagColor={colors.ink}
        lines={["返品の期限を含む"]}
        amount={progress(at(2), 0.2, 0.45)}
      />
      <Cross x={X + W - 56} y={815} amount={progress(at(2), 0.6, 0.4) * (1 - reply)} />
      <Check x={X + W - 56} y={815} amount={reply} />
    </Stage>
  );
}
