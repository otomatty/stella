// 文と動きの対応 (左にコード、右に図。コードの枠は [24,300,976,152]、1 行 45px)
// 0 「コードでは、送り先をプロキシに向けています。」1 行目を明るくし ANTHROPIC_BASE_URL に青の下線。エージェントの箱とプロキシの箱が出る。
// 1 「エージェントは、キーなしで、リクエストを送ります。」エージェントからプロキシへ矢印。
// 2 「プロキシは、エージェントの外で動きます。」プロキシの箱をピンクの枠で囲む。
// 3 「プロキシが、リクエストにキーを付け足します。」プロキシの中にキーの札。プロキシから Claude へ矢印、矢印にキーの絵。
// 4 「プロキシは、送ってよい宛先だけを通せます。」「宛先を限る」の札。
// 5 「プロキシは、すべてのリクエストを記録できます。」「記録を残す」の札。
// 6 「キーは、プロキシの 1 か所に置けば足ります。」キーの札をピンクの枠で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// エージェント [1010,420,220,200]、プロキシ [1330,300,300,440]、Claude 中心 [1800,520]
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  Arr,
  Box,
  Chip,
  ClaudeBox,
  colors,
  KeyIcon,
  KeyTag,
  keyTagWidth,
  progress,
  Ring,
  Stage,
  useBeats,
  useSeconds,
} from "./lib/kit";

const code = [
  "// エージェントの環境 (キーなし)",
  'export ANTHROPIC_BASE_URL="http://localhost:8080"',
];
const AG = { x: 1120, y: 520, w: 220, h: 200 };
const PX = { x: 1480, y: 520, w: 300, h: 440 };

export default function ProxyScene({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [2.6, 2.6, 2.4, 2.6, 2.6, 2.6, 2.8]);
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={380}
        width={976}
        fontSize={30}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [0, 1] },
        ]}
        underlines={[
          { line: 1, text: "ANTHROPIC_BASE_URL", color: colors.blue, from: beats[0].start },
        ]}
      />
      <Box
        x={AG.x}
        y={AG.y}
        w={AG.w}
        h={AG.h}
        title="環境"
        titleFont={24}
        dashed
        amount={progress(at(0), 0, 0.5)}
      >
        <Chip x={0} y={20} text="エージェント" color={colors.violet} solid font={24} />
      </Box>
      <Box
        x={PX.x}
        y={PX.y}
        w={PX.w}
        h={PX.h}
        title="プロキシ"
        color={colors.blue}
        amount={progress(at(0), 0.3, 0.5)}
      >
        <KeyTag x={0} y={-60} color={colors.amber} font={22} amount={progress(at(3), 0, 0.4)} />
        <Chip
          x={0}
          y={40}
          text="宛先を限る"
          color={colors.blue}
          font={24}
          amount={progress(at(4), 0, 0.4)}
        />
        <Chip
          x={0}
          y={120}
          text="記録を残す"
          color={colors.blue}
          font={24}
          amount={progress(at(5), 0, 0.4)}
        />
      </Box>
      <ClaudeBox x={1800} y={480} size={190} amount={progress(at(3), 0, 0.4)} />
      <Arr
        x1={AG.x + AG.w / 2 + 10}
        y1={AG.y}
        x2={PX.x - PX.w / 2 - 10}
        y2={AG.y}
        color={colors.blue}
        amount={progress(at(1), 0.2, 0.5)}
      />
      <Arr
        x1={PX.x + PX.w / 2 + 10}
        y1={PX.y}
        x2={1700}
        y2={PX.y}
        color={colors.amber}
        amount={progress(at(3), 0.4, 0.5)}
      />
      <Appear x={1655} y={PX.y - 44} amount={progress(at(3), 0.7, 0.4)}>
        <KeyIcon color={colors.amber} size={40} />
      </Appear>
      <Ring
        x={PX.x}
        y={PX.y}
        w={PX.w + 24}
        h={PX.h + 24}
        r={26}
        amount={progress(at(2), 0, 0.3) * (1 - progress(at(3), 0, 0.2))}
      />
      <Ring
        x={PX.x}
        y={PX.y - 60}
        w={keyTagWidth(22) + 24}
        h={76}
        amount={progress(at(6), 0, 0.3)}
      />
    </Stage>
  );
}
