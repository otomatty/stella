// 文と動きの対応 (左にコード、右に スキーマ → リクエスト → 応答 → 読み込んだ値)
// 0 「スキーマは、リクエストの output_config に渡します。」3〜4 行目を明るくし、スキーマの札からリクエストの札へ矢印。
// 1 「type には、json_schema を指定します。」json_schema に下線。リクエストの札をピンクで囲む。
// 2 「Claude は、そのスキーマに合う JSON を返します。」リクエストから応答の札へ矢印。応答の札に JSON が出る。
// 3 「JSON は、応答の text ブロックに入って届きます。」7 行目を明るくし、応答の札をピンクで囲む。
// 4 「その文字列を、JSON として読み込みます。」8 行目を明るくし、応答の札から読み込んだ値の札へ矢印。
// 5 「最初の問い合わせから、注文番号と用件を受け取れました。」読み込んだ値の札をピンクで囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Card, Stage, colors, progress, useBeats, useTime } from "./lib/kit";

const lines = [
  "const response = await client.messages.create({",
  "  model, max_tokens: 1024, messages,",
  "  output_config: {",
  '    format: { type: "json_schema", schema },',
  "  },",
  "});",
  "// text は応答の text ブロックの文字列",
  "const data = JSON.parse(text);",
];
const X = 1480;
const W = 760;
const H = 130;

export default function Send({ beats }: MotionProps) {
  const at = useBeats(beats, 3);
  const time = useTime();
  return (
    <Stage>
      <CodePane
        lines={lines}
        x={24}
        y={300}
        width={976}
        fontSize={28}
        time={time}
        lit={[
          { at: beats[0].start, lines: [2, 3] },
          { at: beats[1].start, lines: [3] },
          { at: beats[2].start, lines: [0, 5] },
          { at: beats[3].start, lines: [6] },
          { at: beats[4].start, lines: [7] },
          { at: beats[5].start, lines: [7] },
        ]}
        underlines={[
          { line: 2, text: "output_config", color: colors.assistant, from: beats[0].start },
          { line: 3, text: "json_schema", color: colors.accent, from: beats[1].start },
        ]}
      />
      <Card
        x={X}
        y={170}
        w={W}
        h={H}
        title="スキーマ"
        border={colors.user}
        amount={progress(at(0), 0, 0.4)}
        rows={[{ text: "order_id と topic", mono: true, color: colors.user }]}
        center
      />
      <Arrow
        from={{ x: X + 300, y: 240 }}
        to={{ x: X + 300, y: 340 }}
        color={colors.ink}
        draw={progress(at(0), 0.5, 0.5)}
        width={6}
      />
      <Card
        x={X}
        y={420}
        w={W}
        h={H}
        title="リクエスト"
        amount={progress(at(0), 0.5, 0.4)}
        rows={[{ text: "output_config.format", mono: true, color: colors.assistant }]}
        center
        frame={progress(at(1), 0.5, 0.4)}
      />
      <Arrow
        from={{ x: X + 300, y: 490 }}
        to={{ x: X + 300, y: 590 }}
        color={colors.ink}
        draw={progress(at(2), 0.3, 0.5)}
        width={6}
      />
      <Card
        x={X}
        y={670}
        w={W}
        h={H}
        title="応答の text ブロック"
        border={colors.user}
        amount={progress(at(2), 0.8, 0.4)}
        rows={[
          {
            text: '{"order_id":"A-1042","topic":"return"}',
            mono: true,
            color: colors.user,
            size: 28,
          },
        ]}
        center
        frame={progress(at(3), 0.3, 0.4)}
      />
      <Arrow
        from={{ x: X + 300, y: 740 }}
        to={{ x: X + 300, y: 830 }}
        color={colors.ink}
        draw={progress(at(4), 0.3, 0.5)}
        width={6}
      />
      <Card
        x={X}
        y={890}
        w={W}
        h={90}
        amount={progress(at(4), 0.8, 0.4)}
        rows={[{ text: "data.order_id  /  data.topic", mono: true, size: 28 }]}
        center
        frame={progress(at(5), 0.3, 0.4)}
      />
    </Stage>
  );
}
