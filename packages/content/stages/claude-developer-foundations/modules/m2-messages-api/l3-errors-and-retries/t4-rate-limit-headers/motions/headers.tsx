// 文と動きの対応 (左にコード、右に図。コードの枠は [24,300,976,191]、1 行 48px)
// motion の beats は、用語の幕 (term) の文を数えない。
// 0 「成功した応答にも、制限の残りが、ヘッダーで付いています。」1 行目を明るくする。
// (用語の幕 「応答に付く情報の欄を、レスポンスヘッダーと呼びます。」)
// 1 「requests-remaining は、送れるリクエスト数の残りです。」2 行目を明るくし、requests-remaining に青の下線。右上にリクエスト数の目盛り (青)。
// 2 「この応答では、残りが 1 件です。」2 行目の 1 に青の下線。目盛りがほとんど空になり「1」が出る。
// 3 「tokens-remaining は、使えるトークン数の残りです。」3 行目を明るくし、tokens-remaining に紫の下線。右中央にトークン数の目盛り (紫)。
// 4 「こちらは、18000 トークンあります。」3 行目の 18000 に紫の下線。目盛りが 7 割ほど埋まり「18000」が出る。
// 5 「どちらかを使い切ると、429 になります。」両方の目盛りを明るくし、下に赤い 429 の札。
//
// 文末の主な矩形 [x, y, 幅, 高さ]: 目盛り [1140,330,560,56]・[1140,570,560,56]、429 の札 (1460,820)。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Label, Pill } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "HTTP 200",
  "anthropic-ratelimit-requests-remaining: 1",
  "anthropic-ratelimit-tokens-remaining: 18000",
];

function Gauge({
  y,
  title,
  color,
  fill,
  value,
  show,
}: {
  y: number;
  title: string;
  color: string;
  fill: number;
  value: string;
  show: number;
}) {
  return (
    <Appear x={0} y={0} amount={show}>
      <Label x={1140} y={y - 40} text={title} size={32} anchor="start" />
      <rect x={1140} y={y} width={560} height={56} rx={14} fill={colors.gray} />
      <rect x={1140} y={y} width={Math.max(0, 560 * fill)} height={56} rx={14} fill={color} />
      <Label
        x={1720}
        y={y + 42}
        text={value}
        size={40}
        mono
        anchor="start"
        color={color}
        opacity={fill > 0.01 ? 1 : 0}
      />
    </Appear>
  );
}

export default function Headers({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.4, 3.2, 2.2, 3.0, 2.4, 2.8]);
  const reqFill = 1 - 0.92 * progress(at(2), 0.1, 0.8);
  const tokFill = 0.72 * progress(at(4), 0.1, 0.8);
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={300}
        width={976}
        time={time}
        fontSize={32}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1] },
          { at: beats[3].start, lines: [2] },
          { at: beats[5].start, lines: [1, 2] },
        ]}
        underlines={[
          { line: 1, text: "requests-remaining", color: colors.blue, from: beats[1].start },
          { line: 1, text: "1", color: colors.blue, from: beats[2].start },
          { line: 2, text: "tokens-remaining", color: colors.violet, from: beats[3].start },
          { line: 2, text: "18000", color: colors.violet, from: beats[4].start },
        ]}
      />
      <Gauge
        y={330}
        title="リクエスト数の残り"
        color={colors.blue}
        fill={reqFill}
        value="1"
        show={progress(at(1), 0.3, 0.5)}
      />
      <Gauge
        y={570}
        title="トークン数の残り"
        color={colors.violet}
        fill={tokFill}
        value="18000"
        show={progress(at(3), 0.3, 0.5)}
      />
      <Pill
        x={1460}
        y={820}
        text="429"
        font={40}
        fill={colors.red}
        color="white"
        mono
        amount={progress(at(5), 0.8, 0.4)}
      />
      <Label
        x={1100}
        y={832}
        text="どちらかを使い切ると"
        size={30}
        anchor="start"
        opacity={progress(at(5), 0.4, 0.4)}
      />
    </Stage>
  );
}
