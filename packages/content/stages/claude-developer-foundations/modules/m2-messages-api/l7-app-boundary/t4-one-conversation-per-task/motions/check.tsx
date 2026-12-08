// 文と動きの対応 (左に返品のタブ、右に配送先のタブのリクエストの記録)
// 0 「両方のタブから、続けて送信してみます。」2 つの記録の札が出る。
// 1 「返品のタブの messages は、返品の発言だけです。」左の札に ○。
// 2 「配送先のタブの messages は、配送先の発言だけです。」右の札に ○。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, colors, Mark } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Check({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Card
        x={500}
        y={480}
        w={780}
        font={30}
        mono
        color={colors.user}
        label="返品のタブのリクエスト"
        lines={[
          "messages: [",
          "  user: 返品の方法は？",
          "  assistant: 送り状を同封します",
          "  user: 返送の期限は？",
          "]",
        ]}
        amount={progress(at(0), 0, 0.5)}
      />
      <Card
        x={1440}
        y={480}
        w={780}
        font={30}
        mono
        color={colors.system}
        label="配送先のタブのリクエスト"
        lines={[
          "messages: [",
          "  user: 届け先を変えたい",
          "  assistant: 新しい住所をどうぞ",
          "  user: 郵便番号は 100-0001",
          "]",
        ]}
        amount={progress(at(0), 0.2, 0.5)}
      />
      <Mark x={500} y={800} ok amount={progress(at(1), 0, 0.4)} size={40} />
      <Mark x={1440} y={800} ok amount={progress(at(2), 0, 0.4)} size={40} />
    </Stage>
  );
}
