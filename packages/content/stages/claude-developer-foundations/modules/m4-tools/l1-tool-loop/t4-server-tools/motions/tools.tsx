// 文と動きの対応 (左にコード、右に実行する場所の 2 段)
// 0 「tools には、2 つのツールを並べて書けます。」2・3 行目を明るくする。右に点線の 2 段 (上: 青、下: 紫)。
// 1 「get_order_status は、自分で定義したツールです。」2 行目に青の下線。上の段に get_order_status の箱。段の名前「アプリが実行」が出る。
// (用語「クライアントツール」の文は共通処理が重ねて出す。以降の番号は beats の添字)
// 2 「web_search は、Anthropic が用意したツールです。」3 行目に紫の下線。下の段に web_search の箱。段の名前「Anthropic が実行」が出る。
// (用語「サーバーツール」の文は共通処理が重ねて出す)
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";
import { colors, MONO } from "./lib/parts";

const code = [
  "tools: [",
  '  { name: "get_order_status", input_schema },',
  '  { type: "web_search_20260209", name: "web_search" },',
  "],",
];

function Lane({
  y,
  color,
  amount,
  dashed,
}: {
  y: number;
  color: string;
  amount: number;
  dashed: boolean;
}) {
  return (
    <g opacity={amount}>
      <rect
        x={1090}
        y={y}
        width={780}
        height={250}
        rx={24}
        fill="white"
        stroke={color}
        strokeWidth={5}
        strokeDasharray={dashed ? "12 10" : undefined}
      />
    </g>
  );
}

function ToolBox({
  x,
  y,
  text,
  color,
  amount,
}: {
  x: number;
  y: number;
  text: string;
  color: string;
  amount: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect x={-290} y={-50} width={580} height={100} rx={18} fill={color} />
      <text
        y={14}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize={42}
        fontWeight={600}
        fill="white"
      >
        {text}
      </text>
    </Appear>
  );
}

export default function Tools({ beats }: MotionProps) {
  const at = useBeats(beats, [3.0, 3.4, 3.4]);
  const time = useSeconds();
  const label1 = progress(at(1), 1.6, 0.4);
  const label2 = progress(at(2), 1.6, 0.4);
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={380}
        width={1000}
        fontSize={28}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1, 2] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [2] },
        ]}
        underlines={[
          { line: 1, text: '"get_order_status"', color: colors.app, from: beats[1].start },
          { line: 2, text: '"web_search"', color: colors.claude, from: beats[2].start },
        ]}
      />
      <Lane y={180} color={colors.app} amount={progress(at(0), 0.8, 0.4)} dashed={at(1) < 0.1} />
      <Lane y={500} color={colors.claude} amount={progress(at(0), 1.2, 0.4)} dashed={at(2) < 0.1} />
      <ToolBox
        x={1480}
        y={305}
        text="get_order_status"
        color={colors.app}
        amount={progress(at(1), 0.2, 0.4)}
      />
      <ToolBox
        x={1480}
        y={625}
        text="web_search"
        color={colors.claude}
        amount={progress(at(2), 0.2, 0.4)}
      />
      <text
        x={1480}
        y={170}
        textAnchor="middle"
        fontSize={34}
        fontWeight={700}
        fill={colors.app}
        opacity={label1}
      >
        アプリが実行
      </text>
      <text
        x={1480}
        y={490}
        textAnchor="middle"
        fontSize={34}
        fontWeight={700}
        fill={colors.claude}
        opacity={label2}
      >
        Anthropic が実行
      </text>
    </Stage>
  );
}
