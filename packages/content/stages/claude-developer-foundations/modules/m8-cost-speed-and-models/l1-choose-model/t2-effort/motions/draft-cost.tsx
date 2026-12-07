// 文と動きの対応 (場面 → やりたいこと → 問い。1 つのイラスト)
// 0 「返信の下書きに、Claude Opus 5.5 を使っています。」下書きの札 → Opus 5.5 の札 → 費用の棒が並ぶ。
// 1 「下書きの質は、足りています。」下書きの札の下に、緑の○と「質は足りている」の札。
// 2 「ただ、費用が高めです。」費用の棒の上に橙の「高め」の札。
// 3 「質を保ったまま、費用を下げたいと思います。」低い点線の棒が出て、ピンクの枠で囲む。
// 4 「どうすればよいでしょうか。」費用の棒の横に疑問の印。
//
// 主な矩形 [x, y, 幅, 高さ]: 下書き [150,380,420,200]、Opus 5.5 [750,410,420,140]、費用の棒 [1460,400,200,300]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  Arrow,
  Card,
  colors,
  MONO,
  Mark,
  Pill,
  progress,
  Question,
  Stage,
  useBeats,
} from "./lib/kit";

export default function DraftCost({ beats }: MotionProps) {
  const at = useBeats(beats, [3, 1.6, 1.8, 3, 1.6]);
  const goal = progress(at(3), 0.2, 0.5);
  return (
    <Stage>
      <Card
        x={360}
        y={480}
        w={420}
        h={200}
        lines={["返信の", "下書き"]}
        font={46}
        amount={progress(at(0), 0, 0.45)}
      />
      <Arrow x1={590} y1={480} x2={740} y2={480} draw={progress(at(0), 0.5, 0.5)} />
      <Appear x={960} y={480} amount={progress(at(0), 0.9, 0.45)}>
        <rect x={-210} y={-70} width={420} height={140} rx={22} fill={colors.ink} />
        <text
          y={14}
          textAnchor="middle"
          fontSize={38}
          fontWeight={700}
          fill="white"
          fontFamily={MONO}
        >
          Claude Opus 5.5
        </text>
      </Appear>
      <Arrow x1={1190} y1={480} x2={1330} y2={480} draw={progress(at(0), 1.4, 0.5)} />
      <Appear x={1560} y={700} amount={progress(at(0), 1.8, 0.45)}>
        <rect x={-100} y={-300} width={200} height={300} rx={14} fill={colors.cost} />
        <text y={60} textAnchor="middle" fontSize={36} fontWeight={600} fill={colors.ink}>
          費用
        </text>
      </Appear>
      <Appear x={1560} y={700} amount={goal}>
        <rect
          x={-100}
          y={-130}
          width={200}
          height={130}
          rx={14}
          fill="white"
          stroke={colors.cost}
          strokeWidth={5}
          strokeDasharray="14 10"
        />
        <rect
          x={-108}
          y={-138}
          width={216}
          height={146}
          rx={20}
          fill="none"
          stroke={colors.accent}
          strokeWidth={5}
        />
      </Appear>
      <Pill x={360} y={660} text="質は足りている" font={34} amount={progress(at(1), 0, 0.45)} />
      <Mark x={150} y={660} kind="good" amount={progress(at(1), 0.2, 0.3)} />
      <Pill
        x={1560}
        y={340}
        text="高め"
        font={34}
        fill={colors.cost}
        color="white"
        amount={progress(at(2), 0, 0.45)}
      />
      <Question x={1790} y={480} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
