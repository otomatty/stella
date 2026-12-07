// 文と動きの対応 (左にコード、右に図。コードの枠は [60,300,940,~380]、1 行 54px)
// (根拠の引用を呼ぶ文は用語の表示で、部品の文には数えない。引用のカードは 0 の文の終わりごろに出る)
// 0 「まず、規約から、関係する箇所を一字一句そのまま抜き出させます。」コードの 2・3 行目を明るくし、「抜き出す」に青の下線。規約の第 2 条に青の帯。
// 1 「次に、抜き出した箇所だけをもとに答えさせます。」コードの 4・5 行目を明るくし、「答える」に紫の下線。引用から紫の答えのカードへ矢印が伸びる。
// 2 「答えの根拠が、引用として残ります。」引用と答えのカードにピンクの枠が付く。
// 3 「目安は、二万トークンを超える長い資料です。」規約の上に札「20k トークン超」が出る。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Card, colors, Pill, Sheet } from "./lib/kit";
import { clauses } from "./lib/clauses";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "質問: 返品はいつまでできますか。",
  "手順 1: 規約から、関係する箇所を",
  "        一字一句そのまま抜き出す。",
  "手順 2: 抜き出した箇所だけをもとに、",
  "        質問に答える。",
];

export default function Build({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.4, 2.8, 2.0, 2.6]);
  const ring = progress(at(2), 0, 0.4);
  return (
    <Stage>
      <text x={60} y={300} fontSize={26} fill={colors.ink}>
        Claude への頼み方
      </text>
      <CodePane
        lines={code}
        x={60}
        y={330}
        width={940}
        fontSize={36}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1, 2] },
          { at: beats[1].start, lines: [3, 4] },
          { at: beats[2].start, lines: [0, 1, 2, 3, 4] },
        ]}
        underlines={[
          { line: 2, text: "抜き出す", color: colors.blue, from: beats[0].start + 0.5 },
          { line: 4, text: "答える", color: colors.violet, from: beats[1].start + 0.5 },
        ]}
      />
      <Appear x={1440} y={330} amount={1}>
        <Sheet
          width={800}
          title="返品規約"
          rows={clauses.map((text, i) => ({
            text,
            color: colors.blue,
            amount: i === 1 ? progress(at(0), 0.6, 0.4) : 0,
          }))}
        />
      </Appear>
      <Appear x={1440} y={110} amount={progress(at(3), 0, 0.4)}>
        <Pill text="20k トークン超" color={colors.amber} mono={false} />
      </Appear>
      <Appear x={1440} y={640} amount={progress(at(0), 2.2, 0.45)}>
        <Card
          width={780}
          lines={["引用  第 2 条 返品は、届いてから 30 日以内です"]}
          font={28}
          fill={colors.blue}
          textColor="white"
          stroke={colors.accent}
          strokeAmount={ring}
        />
      </Appear>
      <Arrow
        x1={1440}
        y1={690}
        x2={1440}
        y2={780}
        amount={progress(at(1), 0, 0.4)}
        color={colors.violet}
      />
      <Appear x={1270} y={850} amount={progress(at(1), 0.3, 0.45)}>
        <Card
          width={440}
          lines={["30 日以内にできます"]}
          font={30}
          fill={colors.violet}
          textColor="white"
          stroke={colors.accent}
          strokeAmount={ring}
        />
      </Appear>
    </Stage>
  );
}
