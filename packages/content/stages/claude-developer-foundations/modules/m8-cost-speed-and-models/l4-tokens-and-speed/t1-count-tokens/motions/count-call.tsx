// 文と動きの対応 (左にコード 6 行、右に図)
// 0 「コードでは、数える呼び出しは count_tokens です。」1 行目を明るくし count_tokens に青の下線。図に青い箱「count_tokens」。
// 1 「渡すのは、メッセージを作るときと同じ入力です。」2〜4 行目を明るくする。model・system・messages の札が箱へ矢印でつながる。
// 2 「返品規約の資料は、system に入れます。」3 行目を明るくし system に紫の下線。system の札をピンクの枠で囲む。
// 3 「問い合わせは、messages に入れます。」4 行目を明るくし messages に紫の下線。messages の札をピンクの枠で囲む。
// 4 「応答には、入力のトークン数が入っています。」6 行目を明るくする。箱から結果の札 input_tokens が出る。
// 5 「数える呼び出しは、無料で使えます。」コードは全行を薄くし、箱の横に「無料」の札。
// 6 「送る前にこの数を見て、入力を目標の長さに合わせられます。」6 行目を明るくし、結果の札をピンクの枠で囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Chip, colors, progress, Stage, useBeats, useSeconds } from "./lib/kit";

const LINES = [
  "response = client.messages.count_tokens(",
  '    model="claude-opus-5-5",',
  "    system=return_policy,",
  "    messages=messages,",
  ")",
  "print(response.json())",
];

export default function CountCall({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const focusSystem = progress(at(2), 0.2, 0.3) * (1 - progress(at(3), 0, 0.3));
  const focusMessages = progress(at(3), 0.2, 0.3) * (1 - progress(at(4), 0, 0.3));
  const focusResult = progress(at(6), 0.2, 0.3);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={300}
        width={976}
        fontSize={36}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1, 2, 3] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [3] },
          { at: beats[4].start, lines: [5] },
          { at: beats[5].start, lines: [] },
          { at: beats[6].start, lines: [5] },
        ]}
        underlines={[
          {
            line: 0,
            text: "count_tokens",
            color: colors.count,
            from: beats[0].start,
            to: beats[1].start,
          },
          {
            line: 2,
            text: "system",
            color: colors.input,
            from: beats[2].start,
            to: beats[3].start,
          },
          {
            line: 3,
            text: "messages",
            color: colors.input,
            from: beats[3].start,
            to: beats[4].start,
          },
        ]}
      />
      <Chip
        x={1300}
        y={230}
        lines={["model"]}
        mono
        fill={colors.gray}
        color={colors.ink}
        w={460}
        amount={progress(at(1), 0, 0.4)}
      />
      <Chip
        x={1300}
        y={330}
        lines={["system  返品規約の資料"]}
        fill={colors.input}
        w={460}
        amount={progress(at(1), 0.25, 0.4)}
        focus={focusSystem}
      />
      <Chip
        x={1300}
        y={430}
        lines={["messages  問い合わせ"]}
        fill={colors.input}
        w={460}
        amount={progress(at(1), 0.5, 0.4)}
        focus={focusMessages}
      />
      <Arrow
        from={{ x: 1300, y: 485 }}
        to={{ x: 1300, y: 560 }}
        amount={progress(at(1), 0.7, 0.4)}
      />
      <Chip
        x={1300}
        y={620}
        lines={["count_tokens"]}
        mono
        fill={colors.count}
        w={460}
        font={32}
        amount={progress(at(0), 0.1, 0.4)}
      />
      <Chip
        x={1650}
        y={620}
        lines={["無料"]}
        fill="white"
        color={colors.ink}
        stroke={colors.gray}
        w={120}
        amount={progress(at(5), 0.1, 0.4)}
      />
      <Arrow
        from={{ x: 1300, y: 680 }}
        to={{ x: 1300, y: 760 }}
        amount={progress(at(4), 0, 0.4)}
        color={colors.count}
      />
      <Chip
        x={1300}
        y={830}
        lines={['{ "input_tokens": 14 }']}
        mono
        fill="white"
        color={colors.count}
        stroke={colors.count}
        w={460}
        font={30}
        amount={progress(at(4), 0.3, 0.4)}
        focus={focusResult}
      />
      <Chip
        x={1620}
        y={830}
        lines={["例"]}
        fill="white"
        color={colors.ink}
        stroke={colors.gray}
        w={80}
        font={24}
        amount={progress(at(4), 0.5, 0.3)}
      />
    </Stage>
  );
}
