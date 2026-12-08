// 文と動きの対応 (左に記録の JSON 6 行、右に変更前と変更後の結果の札)
// 0 「指示を変えるたびに、同じ評価を回します。」変更前・変更後の札と、合格の数が出る。コードの全行を明るくする。
// 1 「結果には、どのコミットで実行したかを記録します。」2 行目を明るくし、青い「コミット」の札が 2 枚出る。
// 2 「使ったモデルの ID も、結果に残します。」3 行目を明るくし、紫の札が 2 枚出る。
// 3 「評価のセットも、結果に残します。」4 行目を明るくし、灰色の札が 2 枚出る。
// 4 「モデルと評価のセットは、変更前と後で同じにします。」3・4 行目を明るくし、紫と灰色の札をまとめてピンクの枠で囲む。
// 5 「条件が同じなので、指示の違いだけを比べられます。」5 行目を明るくし、2 枚の合格の数をピンクの枠で囲む。
// 6 「落ちたケースを開けば、変更したファイルに結び付けられます。」2 行目を明るくし、変更後のコミットの札をピンクの枠で囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, colors, Focus, Pill } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { useSeconds } from "./lib/time";

const LINES = [
  "{",
  '  "commit": "変更後のコミット",',
  '  "model": "claude-opus-5-5",',
  '  "eval": "orders-v3",',
  '  "passed": 17',
  "}",
];
const CARDS = [
  { x: 1000, title: "変更前", commit: "変更前のコミット", passed: "18 / 20" },
  { x: 1460, title: "変更後", commit: "変更後のコミット", passed: "17 / 20" },
];
const TOP = 220;
const W = 400;

export default function RecordScene({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const pair = progress(at(4), 0, 0.4) * (1 - progress(at(5), 0, 0.3));
  const numbers = progress(at(5), 0, 0.4) * (1 - progress(at(6), 0, 0.3));
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={300}
        width={900}
        fontSize={36}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1, 2, 3, 4, 5] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [3] },
          { at: beats[4].start, lines: [2, 3] },
          { at: beats[5].start, lines: [4] },
          { at: beats[6].start, lines: [1] },
        ]}
      />
      {CARDS.map((card, i) => (
        <g key={card.title}>
          <Card
            x={card.x}
            y={TOP}
            w={W}
            h={640}
            tag={card.title}
            tagColor={colors.ink}
            lines={[]}
            amount={progress(at(0), i * 0.3, 0.45)}
          />
          <Pill
            x={card.x + 20}
            y={TOP + 120}
            w={360}
            text={card.commit}
            fill={colors.prompt}
            amount={progress(at(1), i * 0.3, 0.4)}
            focus={i === 1 ? progress(at(6), 0, 0.4) : 0}
          />
          <Pill
            x={card.x + 20}
            y={TOP + 240}
            w={360}
            text="claude-opus-5-5"
            fill={colors.model}
            font={26}
            mono
            amount={progress(at(2), i * 0.3, 0.4)}
          />
          <Pill
            x={card.x + 20}
            y={TOP + 360}
            w={360}
            text="orders-v3"
            fill={colors.gray}
            ink={colors.ink}
            font={26}
            mono
            amount={progress(at(3), i * 0.3, 0.4)}
          />
          <Appear x={card.x + W / 2} y={TOP + 540} amount={progress(at(0), 0.5 + i * 0.3, 0.4)}>
            <text textAnchor="middle" fontSize={48} fontWeight={700} fill={colors.ink}>
              {card.passed}
            </text>
          </Appear>
          <Focus x={card.x + 70} y={TOP + 490} width={W - 140} height={80} amount={numbers} />
        </g>
      ))}
      <Focus x={994} y={TOP + 228} width={872} height={190} amount={pair} radius={20} />
    </Stage>
  );
}
