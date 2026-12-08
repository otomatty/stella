// 文と動きの対応 (左にリクエストの tools、右に Claude に届く定義)
// 0 「注文番号の照会は、リクエストの tools に定義を入れます。」コードの枠が出る。右に灰の枠と get_order_status の札。
// 1 「定義には、名前と説明と、入力の形があります。」2〜4 行目を明るくする。枠に「名前」「説明」「入力の形」の札が出る。
// 2 「Claude は、依頼と説明を照らして、使うか決めます。」3 行目を明るくする。下に依頼の札が出て、「説明」へ矢印。「説明」をピンクの枠で囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  Arrow,
  Card,
  colors,
  Focus,
  progress,
  Stage,
  useBeats,
  useSeconds,
} from "./lib/kit";

const LINES = [
  "tools=[{",
  '  "name": "get_order_status",',
  '  "description": "注文の状況を調べる",',
  '  "input_schema": {"type": "object"}',
  "}]",
];
const PARTS = [
  { x: 1260, text: "名前" },
  { x: 1480, text: "説明" },
  { x: 1700, text: "入力の形" },
];

export default function Tool({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={380}
        width={976}
        time={time}
        lit={[
          { at: beats[1].start, lines: [1, 2, 3] },
          { at: beats[2].start, lines: [2] },
        ]}
        underlines={[{ line: 2, text: "description", color: colors.other, from: beats[2].start }]}
      />
      <Appear x={1480} y={440} amount={progress(at(0), 0.2, 0.45)}>
        <rect
          x={-400}
          y={-200}
          width={800}
          height={400}
          rx={24}
          fill="none"
          stroke={colors.other}
          strokeWidth={5}
        />
        <text x={-370} y={-152} fontSize={28} fontWeight={600} fill={colors.other}>
          Claude に届く定義
        </text>
      </Appear>
      <Card
        x={1480}
        y={370}
        w={560}
        h={90}
        lines={["get_order_status"]}
        mono
        stroke={colors.other}
        amount={progress(at(0), 0.5, 0.4)}
      />
      {PARTS.map((part, i) => (
        <Card
          key={part.text}
          x={part.x}
          y={510}
          w={200}
          h={90}
          lines={[part.text]}
          font={28}
          fill={colors.gray}
          amount={progress(at(1), i * 0.25, 0.4)}
        />
      ))}
      <Focus x={1480} y={510} w={200} h={90} amount={progress(at(2), 0.5, 0.3)} />
      <Card
        x={1480}
        y={800}
        w={640}
        h={100}
        lines={["依頼: 注文 1234 の状況は?"]}
        fill={colors.soft}
        stroke={colors.muted}
        amount={progress(at(2), 0, 0.4)}
      />
      <Arrow
        x1={1480}
        y1={745}
        x2={1480}
        y2={575}
        amount={progress(at(2), 0.3, 0.4)}
        color={colors.other}
      />
    </Stage>
  );
}
