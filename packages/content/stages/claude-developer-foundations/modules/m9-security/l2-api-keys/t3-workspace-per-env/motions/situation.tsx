// 文と動きの対応 (左に今の構成の箱、右に疑問の印)
// 0 「注文サポートの要約は、本番で動いています。」箱 (いまの構成) と「本番の要約」の札 (琥珀) が出る。
// 1 「開発でも、同じキーを使って、まとめて試験します。」「開発の試験」の札 (青)、共通のキーの札、矢印 2 本が出る。
// 2 「すると、使用量が、本番と開発で混ざります。」箱の下に、琥珀と青が 1 本に並んだ使用量の棒が出る。
// 3 「開発の使用量を、分けて見たいと思います。」棒の青い部分にピンクの枠。
// 4 「どうすればよいでしょうか。」右にピンクの「?」。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 箱 [170,250,1060,600]、使用量の棒 [360,670,700,50]
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  Arr,
  Box,
  Chip,
  colors,
  KeyTag,
  Label,
  progress,
  QuestionMark,
  Ring,
  Stage,
  useBeats,
} from "./lib/kit";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [2.2, 3.0, 2.6, 2.6, 1.4]);
  return (
    <Stage>
      <Box x={700} y={540} w={1060} h={600} title="いまの構成" amount={progress(at(0), 0, 0.5)}>
        <Chip
          x={-300}
          y={-110}
          text="本番の要約"
          color={colors.amber}
          solid
          font={32}
          amount={progress(at(0), 0.4, 0.4)}
        />
        <Chip
          x={-300}
          y={20}
          text="開発の試験"
          color={colors.blue}
          solid
          font={32}
          amount={progress(at(1), 0, 0.4)}
        />
        <KeyTag x={250} y={-45} color={colors.muted} amount={progress(at(1), 0.4, 0.4)} />
        <Arr
          x1={-170}
          y1={-110}
          x2={90}
          y2={-60}
          color={colors.muted}
          amount={progress(at(0), 0.8, 0.5)}
        />
        <Arr
          x1={-170}
          y1={20}
          x2={90}
          y2={-30}
          color={colors.muted}
          amount={progress(at(1), 0.7, 0.5)}
        />
        <Appear amount={progress(at(2), 0, 0.5)}>
          <Label x={-440} y={170} text="使用量" font={28} anchor="start" />
          <rect x={-340} y={140} width={420} height={56} rx={10} fill={colors.amber} />
          <rect x={80} y={140} width={280} height={56} rx={10} fill={colors.blue} />
          <text x={-130} y={178} textAnchor="middle" fontSize={26} fontWeight={600} fill="white">
            本番
          </text>
          <text x={220} y={178} textAnchor="middle" fontSize={26} fontWeight={600} fill="white">
            開発
          </text>
        </Appear>
        <Ring x={220} y={168} w={300} h={78} amount={progress(at(3), 0, 0.3)} />
      </Box>
      <QuestionMark x={1600} y={620} amount={progress(at(4), 0, 0.4)} size={260} />
    </Stage>
  );
}
