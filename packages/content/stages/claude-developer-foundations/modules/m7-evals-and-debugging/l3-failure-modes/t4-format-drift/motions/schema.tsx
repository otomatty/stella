// 文と動きの対応 (左にスキーマのコード、右に札)
// 0 「形は、スキーマにして、output_config の format に渡します。」1〜2 行目を明るくし、右に「形をスキーマで決める」の札。
// 1 「配送番号の項目名は、deliveryId で、型は文字列です。」5 行目を明るくし deliveryId に青い下線。右に青い札。
// 2 「状態の項目名は、status で、値は二つに決めます。」6 行目を明るくし status に青い下線。右に青い札。
// 3 「この 2 つを、必須の項目にします。」7 行目を明るくする。右の 2 つの札を囲む。
// 4 「これで、集計処理が読める形で、応答が返ります。」全行を明るくし、右の札に緑の丸。
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Box,
  CodePane,
  colors,
  Pill,
  progress,
  Ring,
  Stage,
  useBeats,
  useSeconds,
} from "./lib/kit";

const LINES = [
  "output_config: { format: {",
  '  type: "json_schema",',
  '  schema: { type: "object",',
  "    properties: {",
  '      deliveryId: { type: "string" },',
  '      status: { enum: ["shipped", "pending"] } },',
  '    required: ["deliveryId", "status"] } } }',
];

export default function Schema({ beats }: MotionProps) {
  const at = useBeats(beats);
  const time = useSeconds();
  const both = progress(at(3), 0.2, 0.3) * (1 - progress(at(4), 0, 0.3));
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={30}
        y={250}
        width={1000}
        fontSize={30}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1] },
          { at: beats[1].start, lines: [4] },
          { at: beats[2].start, lines: [5] },
          { at: beats[3].start, lines: [6] },
          { at: beats[4].start, lines: [0, 1, 2, 3, 4, 5, 6] },
        ]}
        underlines={[
          {
            line: 4,
            text: "deliveryId",
            color: colors.blue,
            from: beats[1].start,
            to: beats[2].start,
          },
          { line: 5, text: "status", color: colors.blue, from: beats[2].start, to: beats[3].start },
        ]}
      />
      <Box
        x={1110}
        y={190}
        w={720}
        h={100}
        lines={["形を、スキーマで決める"]}
        font={36}
        stroke={colors.violet}
        color={colors.violet}
        amount={progress(at(0), 0.2, 0.4)}
      />
      <Pill
        x={1440}
        y={400}
        text="deliveryId: 文字列"
        fill={colors.blue}
        font={34}
        mono
        amount={progress(at(1), 0.2, 0.4)}
        focus={both}
      />
      <Pill
        x={1440}
        y={510}
        text="status: shipped か pending"
        fill={colors.blue}
        font={32}
        mono
        amount={progress(at(2), 0.2, 0.4)}
        focus={both}
      />
      <Box
        x={1110}
        y={640}
        w={720}
        h={110}
        lines={["集計処理が読める形"]}
        font={36}
        amount={progress(at(4), 0, 0.4)}
      />
      <Ring x={1770} y={695} amount={progress(at(4), 0.4, 0.3)} r={26} />
    </Stage>
  );
}
