// 文と動きの対応 (左右に設定とエージェントの箱を並べる。コードの枠は [40,140,860,98]・[1000,140,900,98])
// 0 「どちらも、エージェントの環境の設定です。」2 つのコードの枠と、エージェントの箱が出る。
// 1 「左は、環境変数にキーを置いています。」左のコードを明るくし ANTHROPIC_API_KEY に琥珀色の下線。左の箱にキーの札。
// 2 「右は、送り先をプロキシに向けて、キーは置きません。」右のコードを明るくし ANTHROPIC_BASE_URL に青の下線。プロキシの箱とキーの札、矢印。
// 3 「ここへ、文章に紛れた指示が届いたとします。」2 つの箱の上から、ピンクの「紛れた指示」の札が矢印で入る。
// 4 「左のエージェントは、キーを見られる場所にいます。」左のキーの札をピンクの枠で囲み、赤の ✕。
// 5 「右のエージェントは、キーを一度も見ません。」右の箱に緑の ○。
// 6 「キーは、エージェントの外に置いたままにします。」プロキシのキーの札をピンクの枠で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 左の箱 [120,330,700,420]、右の箱 [1000,330,400,420]、プロキシ [1560,330,280,420]
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Arr,
  Box,
  Check,
  Chip,
  colors,
  Cross,
  KeyTag,
  keyTagWidth,
  progress,
  Ring,
  Stage,
  useBeats,
  useSeconds,
} from "./lib/kit";

const LEFT = { x: 470, y: 560, w: 700, h: 420 };
const AGENT = { x: 1200, y: 560, w: 400, h: 420 };
const PROXY = { x: 1700, y: 560, w: 280, h: 420 };

export default function Compare({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [2.2, 2.4, 3.0, 2.6, 2.6, 2.4, 2.6]);
  const intro = progress(at(0), 0, 0.5);
  const hit = progress(at(3), 0.5, 0.4);
  return (
    <Stage>
      <g opacity={intro}>
        <CodePane
          lines={['export ANTHROPIC_API_KEY="sk-ant-..."']}
          x={40}
          y={140}
          width={860}
          fontSize={30}
          time={time}
          lit={[
            { at: beats[1].start, lines: [0] },
            { at: beats[2].start, lines: [] },
          ]}
          underlines={[
            { line: 0, text: "ANTHROPIC_API_KEY", color: colors.amber, from: beats[1].start },
          ]}
        />
        <CodePane
          lines={['export ANTHROPIC_BASE_URL="http://localhost:8080"']}
          x={1000}
          y={140}
          width={900}
          fontSize={28}
          time={time}
          lit={[
            { at: beats[1].start, lines: [] },
            { at: beats[2].start, lines: [0] },
          ]}
          underlines={[
            { line: 0, text: "ANTHROPIC_BASE_URL", color: colors.blue, from: beats[2].start },
          ]}
        />
      </g>
      <Box
        x={LEFT.x}
        y={LEFT.y}
        w={LEFT.w}
        h={LEFT.h}
        title="エージェントの環境"
        titleBottom
        dashed
        amount={intro}
      >
        <Chip x={0} y={-20} text="エージェント" color={colors.violet} solid font={30} />
      </Box>
      <Box
        x={AGENT.x}
        y={AGENT.y}
        w={AGENT.w}
        h={AGENT.h}
        title="エージェントの環境"
        titleFont={24}
        titleBottom
        dashed
        amount={intro}
      >
        <Chip x={0} y={-20} text="エージェント" color={colors.violet} solid font={30} />
      </Box>
      <KeyTag x={LEFT.x} y={LEFT.y + 100} color={colors.amber} amount={progress(at(1), 0.3, 0.4)} />
      <Box
        x={PROXY.x}
        y={PROXY.y}
        w={PROXY.w}
        h={PROXY.h}
        title="プロキシ"
        color={colors.blue}
        amount={progress(at(2), 0.3, 0.5)}
      />
      <KeyTag
        x={PROXY.x}
        y={PROXY.y + 40}
        color={colors.amber}
        font={20}
        amount={progress(at(2), 0.8, 0.4)}
      />
      <Arr
        x1={AGENT.x + AGENT.w / 2 + 10}
        y1={AGENT.y}
        x2={PROXY.x - PROXY.w / 2 - 10}
        y2={AGENT.y}
        color={colors.blue}
        amount={progress(at(2), 0.6, 0.5)}
      />
      {[LEFT, AGENT].map((box) => (
        <g key={box.x}>
          <Chip
            x={box.x}
            y={box.y - box.h / 2 - 40}
            text="紛れた指示"
            color={colors.accent}
            font={26}
            amount={progress(at(3), 0, 0.4)}
          />
          <Arr
            x1={box.x}
            y1={box.y - box.h / 2 - 8}
            x2={box.x}
            y2={box.y - 60}
            color={colors.accent}
            amount={hit}
          />
        </g>
      ))}
      <Ring
        x={LEFT.x}
        y={LEFT.y + 100}
        w={keyTagWidth(26) + 30}
        h={84}
        amount={progress(at(4), 0, 0.3) * (1 - progress(at(6), 0, 0.2))}
      />
      <Cross
        x={LEFT.x + keyTagWidth(26) / 2 + 50}
        y={LEFT.y + 100}
        s={1.3}
        amount={progress(at(4), 0.2, 0.3)}
      />
      <Check x={AGENT.x} y={AGENT.y + 110} amount={progress(at(5), 0, 0.4)} />
      <Ring
        x={PROXY.x}
        y={PROXY.y + 40}
        w={keyTagWidth(20) + 24}
        h={72}
        amount={progress(at(6), 0, 0.3)}
      />
    </Stage>
  );
}
