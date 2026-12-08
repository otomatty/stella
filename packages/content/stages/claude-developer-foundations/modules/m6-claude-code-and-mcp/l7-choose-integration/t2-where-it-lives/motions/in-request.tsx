// 文と動きの対応 (左に tools、右に二つの枠。青 = Anthropic、紫 = このアプリ)
// 0 「リクエストの tools には、二つのツールがあります。」コードの枠が出る。右に枠が二つ (空) 出る。
// 1 「web_search は、Anthropic の基盤で動くサーバーツールです。」2・3 行目を明るくし web_search に青の下線。青の枠に札が出る。
// 2 「アプリには、この検索を動かすコードが要りません。」青の札をピンクの枠で囲む。
// 3 「この検索の運用は、Anthropic が受け持ちます。」青の枠の下に「運用: Anthropic」の札が出る。
// 4 「check_return_eligibility は、アプリが動かすツールです。」4〜6 行目を明るくし名前に紫の下線。紫の枠に札が出る。
// 5 「呼ばれたら、アプリのコードが実行して、結果を返します。」紫の札をピンクの枠で囲む。
// 6 「こちらは、アプリの担当者が直します。」紫の枠の下に「運用: アプリの担当者」の札が出る。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  Card,
  colors,
  Focus,
  Label,
  progress,
  Stage,
  useBeats,
  useSeconds,
} from "./lib/kit";

const LINES = [
  "tools=[",
  '  {"type": "web_search_20260209",',
  '   "name": "web_search"},',
  '  {"name": "check_return_eligibility",',
  '   "description": "返品の可否を判断する",',
  '   "input_schema": {"type": "object"}}',
  "]",
];

function Zone({
  y,
  color,
  title,
  amount,
}: {
  y: number;
  color: string;
  title: string;
  amount: number;
}) {
  return (
    <Appear x={1480} y={y} amount={amount}>
      <rect
        x={-380}
        y={-130}
        width={760}
        height={260}
        rx={24}
        fill="none"
        stroke={color}
        strokeWidth={5}
      />
      <text x={-350} y={-86} fontSize={28} fontWeight={600} fill={color}>
        {title}
      </text>
    </Appear>
  );
}

export default function InRequest({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={330}
        width={976}
        time={time}
        lit={[
          { at: beats[1].start, lines: [1, 2] },
          { at: beats[4].start, lines: [3, 4, 5] },
        ]}
        underlines={[
          {
            line: 2,
            text: "web_search",
            color: colors.mcp,
            from: beats[1].start,
            to: beats[4].start,
          },
          {
            line: 3,
            text: "check_return_eligibility",
            color: colors.skill,
            from: beats[4].start,
          },
        ]}
      />
      <Zone
        y={420}
        color={colors.mcp}
        title="Anthropic の基盤"
        amount={progress(at(0), 0.2, 0.45)}
      />
      <Zone y={780} color={colors.skill} title="このアプリ" amount={progress(at(0), 0.4, 0.45)} />
      <Card
        x={1480}
        y={430}
        w={440}
        h={90}
        lines={["web_search"]}
        mono
        stroke={colors.mcp}
        amount={progress(at(1), 0.2, 0.4)}
      />
      <Focus
        x={1480}
        y={430}
        w={440}
        h={90}
        amount={progress(at(2), 0, 0.3) * (1 - progress(at(3), 0, 0.2))}
      />
      <Label
        x={1480}
        y={515}
        text="運用: Anthropic"
        color={colors.mcp}
        amount={progress(at(3), 0, 0.4)}
      />
      <Card
        x={1480}
        y={790}
        w={600}
        h={90}
        lines={["check_return_eligibility"]}
        mono
        font={28}
        stroke={colors.skill}
        amount={progress(at(4), 0.2, 0.4)}
      />
      <Focus
        x={1480}
        y={790}
        w={600}
        h={90}
        amount={progress(at(5), 0, 0.3) * (1 - progress(at(6), 0, 0.2))}
      />
      <Label
        x={1480}
        y={875}
        text="運用: アプリの担当者"
        color={colors.skill}
        amount={progress(at(6), 0, 0.4)}
      />
    </Stage>
  );
}
