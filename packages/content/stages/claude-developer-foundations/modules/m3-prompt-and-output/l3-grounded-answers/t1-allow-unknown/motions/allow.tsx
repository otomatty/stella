// 文と動きの対応 (左にコード、右に図。コードの枠は [60,300,900,368]、1 行 45px)
// 0 「指示に、規約の内容だけで答えるよう書きます。」3 行目を書き換え、下に規約のシートが出て、返事の札へ矢印が伸びる。
// 1 「続けて、分からないと答えてよいと書きます。」4・5 行目を書き足し、紫の「分かりません」の札が出る。
// 2 「これで、Claude は、不確かだと認めてよくなります。」古い返事のカードが薄くなる。
// 3 「同じ質問を送ると、分からないと答えました。」新しい返事のカードが出る。
// 4 「規約にない送料を、作り話で答えることはなくなりました。」新しい返事に緑の○が付く。
// 5 「ただし、誤りが完全になくなるわけではありません。」下に橙の札「誤りは残ることがある」が出る。
// 6 「大事な情報は、人が確かめます。」札が紫の人の絵と「人が確かめる」になる。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Bubble, Card, colors, Pill, Sheet } from "./lib/kit";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = ["system: `返品規約を渡します。", "規約の内容で答えてください。`,", "", ""];

export default function Allow({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [2.8, 2.6, 2.8, 2.6, 3.2, 3.0, 2.0]);
  const old = 1 - progress(at(2), 0, 0.4);
  return (
    <Stage>
      <text x={60} y={260} fontSize={26} fill={colors.ink}>
        Claude への指示
      </text>
      <CodePane
        lines={code}
        x={60}
        y={290}
        width={940}
        fontSize={36}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [2, 3] },
          { at: beats[2].start, lines: [0, 1, 2, 3] },
        ]}
        swaps={[
          { line: 1, to: "規約の内容だけで答えてください。", at: beats[0].start },
          { line: 2, to: "分からないときは、", at: beats[1].start },
          { line: 3, to: "「分かりません」と答えてかまいません。`,", at: beats[1].start },
        ]}
        underlines={[
          { line: 1, text: "規約の内容だけ", color: colors.blue, from: beats[0].start + 0.5 },
          { line: 3, text: "「分かりません」", color: colors.violet, from: beats[1].start + 0.5 },
        ]}
      />
      <Bubble_ />
      <g opacity={old}>
        <Appear x={1420} y={460} amount={1}>
          <Card
            width={560}
            lines={["送料は、お客様の", "ご負担です"]}
            stroke={colors.red}
            mark={false}
            font={32}
          />
        </Appear>
      </g>
      <Appear x={1420} y={460} amount={progress(at(3), 0, 0.45)}>
        <Card
          width={560}
          lines={["規約に記載がないため、", "分かりません"]}
          stroke={colors.green}
          mark
          markAmount={progress(at(4), 0, 0.4)}
          font={32}
        />
      </Appear>
      <Appear x={1420} y={800} amount={progress(at(0), 0.2, 0.45) * (1 - progress(at(5), 0, 0.3))}>
        <Sheet
          width={520}
          title="返品規約"
          rows={[{ text: "返品は届いてから 30 日以内" }, { text: "未開封の商品に限ります" }]}
        />
      </Appear>
      <Arrow
        x1={1420}
        y1={700}
        x2={1420}
        y2={560}
        amount={progress(at(0), 0.6, 0.4) * (1 - progress(at(5), 0, 0.3))}
        color={colors.blue}
      />
      <Appear x={1180} y={608} amount={progress(at(1), 0.5, 0.4)}>
        <Pill text="分かりません" color={colors.violet} mono={false} />
      </Appear>
      <Appear x={1150} y={800} amount={progress(at(5), 0, 0.4) * (1 - progress(at(6), 0, 0.3))}>
        <Pill text="誤りは残ることがある" color={colors.amber} mono={false} />
      </Appear>
      <Appear x={1420} y={800} amount={progress(at(6), 0.2, 0.45)}>
        <circle cy={-34} r={26} fill={colors.violet} />
        <path d="M -50 40 Q -50 0 0 0 Q 50 0 50 40 Z" fill={colors.violet} />
        <text x={80} y={24} fontSize={32} fontWeight={700} fill={colors.violet}>
          人が確かめる
        </text>
      </Appear>
    </Stage>
  );
}

function Bubble_() {
  return (
    <g transform="translate(1420 290)">
      <Bubble width={560} lines={["返品の送料は、誰が払いますか"]} />
    </g>
  );
}
