// 文と動きの対応 (左にコード、右に図)
// 0 「コードでは、調べる処理と返信を作る処理を、順番に書きます。」2 行すべてを明るくする。
// (用語「ワークフロー」の文は共通処理が重ねて出すので、この部品の beats には入らない。以降の番号は beats の添字)
// 1 「最初の行で、注文の状況を調べます。」1 行目を明るくし getOrderStatus に青の下線。右に「注文を調べる」の札 (青)。
// 2 「次の行で、その結果を Claude に渡して、返信を作らせます。」2 行目を明るくし askClaude に紫の下線。「Claude が返信を作る」の札 (紫) と青い矢印。
// 3 「順番を決めているのは、コードです。」2 行すべてを明るくし、青の「順番を決めるのは、コード」の札。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card } from "./lib/figure";
import { Arrow, Chip, colors } from "./lib/parts";
import { pulseOf } from "./lib/pulse";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "const order = await getOrderStatus(orderId);",
  "const reply = await askClaude(order);",
];
const X = 1460;

export default function Workflow({ beats }: MotionProps) {
  const at = useBeats(beats, [4.6, 2.8, 4.2, 3.0]);
  const time = useSeconds();
  return (
    <Stage>
      <CodePane
        lines={code}
        fontSize={32}
        x={24}
        y={440}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1] },
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [1] },
          { at: beats[3].start, lines: [0, 1] },
        ]}
        underlines={[
          { line: 0, text: "getOrderStatus", color: colors.app, from: beats[1].start },
          { line: 1, text: "askClaude", color: colors.claude, from: beats[2].start },
        ]}
      />
      <Card
        x={X}
        y={340}
        w={520}
        h={140}
        title="注文を調べる"
        color={colors.app}
        size={38}
        amount={progress(at(1), 0, 0.4)}
        frame={pulseOf(at, 1)}
      />
      <Card
        x={X}
        y={640}
        w={520}
        h={140}
        title="Claude が返信を作る"
        color={colors.claude}
        size={38}
        amount={progress(at(2), 0, 0.4)}
        frame={pulseOf(at, 2)}
      />
      <Arrow
        from={{ x: X, y: 425 }}
        to={{ x: X, y: 555 }}
        color={colors.app}
        draw={progress(at(2), 0, 0.4)}
      />
      <Chip
        x={X}
        y={860}
        text="順番を決めるのは、コード"
        color={colors.app}
        solid
        amount={progress(at(3), 0.2, 0.4)}
      />
    </Stage>
  );
}
