// 文と動きの対応 (左にリクエストの tools、右に Claude の文脈)
// 0 「ツールが増えたら、defer_loading で後から読み込めます。」コードの枠が出る。右に「Claude の文脈」の枠と、定義の札 3 枚。
// 1 「true にすると、探されるまで読み込まれません。」5 行目が書き換わり、1 枚目の札が破線になり薄くなる。
// 2 「アプリは、それでもリクエストに定義を入れます。」2〜5 行目を明るくし、下に「リクエストの tools に入れる」の札が出る。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Card, colors, progress, Stage, useBeats, useSeconds } from "./lib/kit";

const LINES = [
  "tools=[{",
  '  "name": "get_order_status",',
  '  "description": "注文の状況を調べる",',
  '  "input_schema": {"type": "object"}',
  "}]",
];

export default function Defer({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const deferred = progress(at(1), 0.3, 0.5);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={380}
        width={976}
        time={time}
        lit={[{ at: beats[2].start, lines: [1, 2, 3, 4] }]}
        underlines={[{ line: 4, text: "defer_loading", color: colors.other, from: beats[1].start }]}
        swaps={[
          { line: 3, to: '  "input_schema": {"type": "object"},', at: beats[1].start },
          { line: 4, to: '  "defer_loading": true}]', at: beats[1].start },
        ]}
      />
      <Appear x={1480} y={480} amount={progress(at(0), 0.2, 0.45)}>
        <rect
          x={-400}
          y={-250}
          width={800}
          height={500}
          rx={24}
          fill="none"
          stroke={colors.other}
          strokeWidth={5}
        />
        <text x={-370} y={-202} fontSize={28} fontWeight={600} fill={colors.other}>
          Claude の文脈
        </text>
      </Appear>
      <Card
        x={1480}
        y={350}
        w={600}
        h={90}
        lines={["get_order_status の定義"]}
        stroke={colors.other}
        dashed={deferred > 0.5}
        opacity={1 - 0.55 * deferred}
        amount={progress(at(0), 0.5, 0.4)}
      />
      <Card
        x={1480}
        y={470}
        w={600}
        h={90}
        lines={["ほかのツールの定義"]}
        fill={colors.gray}
        amount={progress(at(0), 0.8, 0.4)}
      />
      <Card
        x={1480}
        y={590}
        w={600}
        h={90}
        lines={["ほかのツールの定義"]}
        fill={colors.gray}
        amount={progress(at(0), 1.1, 0.4)}
      />
      <Card
        x={1480}
        y={850}
        w={760}
        h={100}
        lines={["リクエストの tools に、定義は入れる"]}
        stroke={colors.muted}
        amount={progress(at(2), 0, 0.45)}
      />
    </Stage>
  );
}
