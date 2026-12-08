// 文と動きの対応 (左にモデルを替える図、右にコード。コードは effort の行がある)
// 0 「1 つめは、別のモデルに替える方法です。」左に Opus 5.5 → Haiku 5.5 の札と矢印。
// 1 「替えると、質が足りなくなるかもしれません。」Haiku 5.5 の横に「質は?」の札。
// 2 「2 つめは、同じモデルのまま、かける量を下げる方法です。」右にコード。model の行を明るくし、値に紫の下線。
// 3 「この設定を、effort と呼びます。」(term。部品の beats には入らない)
// 以下の番号は、動画の文の番号 (部品の beats は 3 の分だけ 1 つ少ない)。
// 4 「effort は、output_config の中に書きます。」5 行目を明るくし、effort に青の下線。2 の文の終わりから出す。
// 5 「モデルを替える前に、まず effort を試せます。」右のコードの枠をピンクで囲み、左を薄くする。
//
// 主な矩形 [x, y, 幅, 高さ]: 左の札 [60,380,360,120]・[60,640,360,120]、コード [960,330,900,326]。

import { CodePane, codePaneHeight } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  Arrow,
  colors,
  MONO,
  Pill,
  progress,
  Stage,
  useBeats,
  useSeconds,
} from "./lib/kit";

const LINES = [
  "await client.messages.create({",
  '  model: "claude-opus-5-5",',
  "  max_tokens: 4096,",
  "  messages,",
  '  output_config: { effort: "low" },',
  "});",
];

function Name({
  y,
  text,
  amount,
  fill,
}: {
  y: number;
  text: string;
  amount: number;
  fill: string;
}) {
  return (
    <Appear x={240} y={y} amount={amount}>
      <rect x={-200} y={-60} width={400} height={120} rx={20} fill={fill} />
      <text
        y={13}
        textAnchor="middle"
        fontSize={34}
        fontWeight={700}
        fill="white"
        fontFamily={MONO}
      >
        {text}
      </text>
    </Appear>
  );
}

export default function TwoWays({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3, 3.2, 4.4, 3.6, 3.4]);
  const dim = progress(at(4), 0, 0.4);
  return (
    <Stage>
      <Appear amount={1} opacity={1 - dim * 0.6}>
        <Name y={400} text="Claude Opus 5.5" amount={progress(at(0), 0, 0.45)} fill={colors.ink} />
        <Arrow x1={240} y1={470} x2={240} y2={590} draw={progress(at(0), 0.6, 0.5)} />
        <Name
          y={660}
          text="Claude Haiku 5.5"
          amount={progress(at(0), 1.2, 0.45)}
          fill={colors.ink}
        />
        <Pill
          x={620}
          y={660}
          text="質は?"
          font={34}
          fill={colors.power}
          color="white"
          amount={progress(at(1), 0, 0.45)}
        />
      </Appear>
      <Appear amount={progress(at(2), 0, 0.45)}>
        <CodePane
          lines={LINES}
          x={700}
          y={330}
          width={1000}
          time={time}
          fontSize={26}
          lit={[
            { at: beats[2].start, lines: [1] },
            { at: beats[2].end + 1.8, lines: [4] },
            { at: beats[3].start, lines: [4] },
          ]}
          underlines={[
            {
              line: 1,
              text: '"claude-opus-5-5"',
              color: colors.power,
              from: beats[2].start,
              to: beats[2].end + 1.8,
            },
            { line: 4, text: "effort", color: colors.speed, from: beats[2].end + 1.8 },
          ]}
        />
        <rect
          x={688}
          y={318}
          width={1024}
          height={codePaneHeight(LINES.length, 26) + 24}
          rx={22}
          fill="none"
          stroke={colors.accent}
          strokeWidth={5}
          opacity={dim}
        />
      </Appear>
    </Stage>
  );
}
