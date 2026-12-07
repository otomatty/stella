// 文と動きの対応 (図だけ。400 と 413 を並べる)
// motion の beats は、用語の幕 (term) の文を数えない。
// 0 「ここで、400 と 413 を比べます。」2 枚のカードと、400 (赤)・413 (紫) の札が出る。
// (用語の幕 「400 は、リクエストの形や中身に誤りがあるという意味です。」)
// 1 「400 では、エラーのメッセージが示す項目を、先に調べます。」左のカードに「メッセージが示す項目」の札。
// 2 「413 では、リクエスト全体のバイト数を、先に調べます。」右のカードに「全体のバイト数」の札。
// 3 「どちらも、リクエストを直してから送ります。」2 枚の送り直しの矢印に✕。下にピンクの枠の札「直してから送る」。
//
// 主な矩形 [x, y, 幅, 高さ]: カード [260,230,600,520]・[1060,230,600,520]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { Box, colors, Label, Loop, Mark, Pill } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const cards = [
  {
    x: 560,
    status: "400",
    color: colors.red,
    title: "先に調べること",
    tag: "メッセージが示す項目",
  },
  {
    x: 1360,
    status: "413",
    color: colors.violet,
    title: "先に調べること",
    tag: "リクエスト全体のバイト数",
  },
];

export default function Compare({ beats }: MotionProps) {
  const at = useBeats(beats, [2.4, 3.6, 3.6, 3.2]);
  const tagAt = [progress(at(1), 0.2, 0.45), progress(at(2), 0.2, 0.45)];
  return (
    <Stage>
      {cards.map((card, i) => (
        <Box
          key={card.status}
          x={card.x}
          y={480}
          width={600}
          height={520}
          amount={progress(at(0), i * 0.3, 0.5)}
        >
          <Pill x={0} y={-190} text={card.status} font={48} fill={card.color} color="white" mono />
          <Appear y={-90} amount={tagAt[i]}>
            <Label text={card.title} size={32} color={colors.muted} />
          </Appear>
          <Pill x={0} y={-10} text={card.tag} font={34} amount={tagAt[i]} />
          <Loop x={0} y={150} draw={progress(at(3), i * 0.3, 0.6)} r={46} color={colors.muted} />
          <Mark x={0} y={150} kind="ng" size={56} amount={progress(at(3), 0.6 + i * 0.3, 0.4)} />
        </Box>
      ))}
      <Pill
        x={960}
        y={860}
        text="直してから送る"
        font={38}
        amount={progress(at(3), 1.2, 0.4)}
        frame={progress(at(3), 1.4, 0.3)}
      />
    </Stage>
  );
}
