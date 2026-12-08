// 文と動きの対応 (左にコード、右にブロックの列。コードは書き換えない)
// 0 「ターンごとに区切りを動かす手間は、省けます。」10 個のブロックの列が出る。
// 1 「コードでは、リクエストの最上位に cache_control を置きます。」3 行目を明るくし、cache_control に白の下線。
// (term) 「この方法を、自動キャッシュと呼びます。」部品の beats には入らない。
// 2 「区切りは、キャッシュできる最後のブロックに付きます。」10 番の下に区切りが付く。
// 3 「会話が伸びると、区切りも後ろへ進みます。」11〜15 番が足され、区切りが 15 番へ滑る。
// 4 「4 つある区切りの枠のうち、1 つを使います。」4 つの枠の札のうち 1 つが埋まる。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, colors, Stage, progress, useBeats, useSeconds } from "./lib/kit";
import { Row, RowFlag, type RowSpec } from "./lib/row";

const ROW: RowSpec = { x0: 990, y: 440, pitch: 58, cell: 52, old: 0, numbers: true };
const LINES = [
  "const res = await client.messages.create({",
  "  model: MODEL,",
  '  cache_control: { type: "ephemeral" },',
  "  system: GUIDE,",
  "  messages: history,",
  "});",
];

export default function Auto({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const grow = progress(at(3), 0, 0.8);
  const flagAt = 9 + 5 * progress(at(3), 0.5, 0.6);
  const slots = progress(at(4), 0, 0.4);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={390}
        width={880}
        time={time}
        lit={[{ at: beats[1].start, lines: [2] }]}
        underlines={[{ line: 2, text: "cache_control", color: "#F4F4F6", from: beats[1].start }]}
      />
      <Row row={ROW} count={10 * progress(at(0), 0, 0.7) + 5 * grow} />
      <RowFlag row={ROW} at={flagAt} amount={progress(at(2), 0, 0.4)} />
      <Appear x={1420} y={760} amount={slots}>
        {[0, 1, 2, 3].map((i) => (
          <rect
            key={i}
            x={-140 + i * 72}
            y={-26}
            width={56}
            height={52}
            rx={10}
            fill={i === 0 ? colors.ink : "white"}
            stroke={colors.ink}
            strokeWidth={3}
          />
        ))}
      </Appear>
    </Stage>
  );
}
