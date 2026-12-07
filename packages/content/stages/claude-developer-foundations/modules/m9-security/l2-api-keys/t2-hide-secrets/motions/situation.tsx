// 文と動きの対応 (左にエージェントの環境、右に Claude)
// 0 「注文サポートのエージェントが、Claude を呼んで、問い合わせを調べています。」破線の箱 (エージェントの環境) と Claude が出て、矢印が伸びる。
// 1 「呼び出すには、キーが要ります。」矢印の上に琥珀色のキーの札。
// 2 「エージェントは、ときどき、外から来た文章も読みます。」下の「外の文章」の札から、箱へ矢印。
// 3 「そこで、エージェントにキーを見せずに、Claude を呼ばせたいと思います。」キーの札にピンクの破線の枠。
// 4 「どうすればよいでしょうか。」右上にピンクの「?」。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 箱 [360,350,520,420]、キーの札 中心 [1110,470]、Claude 中心 [1500,560]、外の文章 中心 [620,860]
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  Arr,
  Box,
  Chip,
  ClaudeBox,
  colors,
  KeyTag,
  keyTagWidth,
  progress,
  QuestionMark,
  Stage,
  useBeats,
} from "./lib/kit";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [3.0, 1.6, 2.6, 3.0, 1.4]);
  const tagW = keyTagWidth(26) + 28;
  return (
    <Stage>
      <Box
        x={620}
        y={560}
        w={520}
        h={420}
        title="エージェントの環境"
        dashed
        amount={progress(at(0), 0, 0.5)}
      >
        <Chip x={0} y={30} text="エージェント" color={colors.violet} solid font={32} />
      </Box>
      <ClaudeBox x={1500} y={520} amount={progress(at(0), 0.3, 0.5)} />
      <Arr x1={900} y1={560} x2={1320} y2={560} amount={progress(at(0), 0.8, 0.6)} />
      <KeyTag x={1110} y={470} color={colors.amber} amount={progress(at(1), 0, 0.4)} />
      <Chip x={620} y={870} text="外の文章" color={colors.blue} amount={progress(at(2), 0, 0.4)} />
      <Arr
        x1={620}
        y1={820}
        x2={620}
        y2={790}
        color={colors.blue}
        amount={progress(at(2), 0.3, 0.5)}
      />
      <Appear amount={progress(at(3), 0.2, 0.4)}>
        <rect
          x={1110 - tagW / 2}
          y={470 - 26 * 1.1 - 14}
          width={tagW}
          height={26 * 2.2 + 28}
          rx={16}
          fill="none"
          stroke={colors.accent}
          strokeWidth={4}
          strokeDasharray="12 10"
        />
      </Appear>
      <QuestionMark x={1500} y={230} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
