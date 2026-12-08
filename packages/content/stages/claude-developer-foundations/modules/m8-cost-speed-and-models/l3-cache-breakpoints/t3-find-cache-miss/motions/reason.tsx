// 文と動きの対応 (左にコード、右に 2 回目の応答の札。コードは書き換えない)
// 0 「応答には、最初に違った場所が返ります。」応答の札と cache_miss_reason.type の行が出る。
// 1 「この応答では、type が system_changed です。」値の青い札が入る。
// 2 「system の内容が、前回と違っていた、という意味です。」値の札の上に説明の札。
// 3 「診断が示すのは、リクエストの違いです。」診断の行をピンクの枠で囲む。
// 4 「読み込めたかは、cache_read_input_tokens で確かめます。」読み込みの行 (0) が出て、ピンクの枠で囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, colors, Fade, Focus, MONO, Stage, progress, useBeats, useSeconds } from "./lib/kit";
import { LINES } from "./lib/code";

const CARD = { x: 1000, y: 400, w: 840, h: 330 };

export default function Reason({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const card = progress(at(0), 0, 0.45);
  const value = progress(at(1), 0, 0.4);
  const note = progress(at(2), 0, 0.4);
  const diag = progress(at(3), 0, 0.4) * (1 - progress(at(4), 0, 0.3));
  const usage = progress(at(4), 0, 0.45);
  const usageRing = progress(at(4), 0.4, 0.4);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={380}
        width={920}
        time={time}
        lit={[{ at: beats[0].start, lines: [4] }]}
      />
      <Fade amount={card}>
        <rect
          x={CARD.x}
          y={CARD.y}
          width={CARD.w}
          height={CARD.h}
          rx={20}
          fill="white"
          stroke={colors.gray}
          strokeWidth={4}
        />
        <text x={CARD.x + 40} y={CARD.y + 56} fontSize={32} fontWeight={700} fill={colors.ink}>
          2 回目の応答
        </text>
        <text
          x={CARD.x + 40}
          y={CARD.y + 150}
          fontFamily={MONO}
          fontSize={28}
          fontWeight={600}
          fill={colors.blue}
        >
          cache_miss_reason.type
        </text>
        <line
          x1={CARD.x + 30}
          x2={CARD.x + CARD.w - 30}
          y1={CARD.y + 195}
          y2={CARD.y + 195}
          stroke={colors.gray}
          strokeWidth={3}
        />
      </Fade>
      <Chip
        x={CARD.x + 650}
        y={CARD.y + 140}
        text="system_changed"
        mono
        font={26}
        fill={colors.blue}
        color="white"
        stroke={colors.blue}
        amount={value}
      />
      <Chip
        x={CARD.x + 590}
        y={CARD.y + 80}
        text="system が前回と違う"
        font={24}
        pad={18}
        h={42}
        amount={note}
        opacity={1 - Math.max(usage, progress(at(3), 0, 0.2))}
      />
      <Focus
        x={CARD.x + 28}
        y={CARD.y + 100}
        width={CARD.w - 56}
        height={80}
        amount={diag}
        radius={16}
      />
      <Fade amount={usage}>
        <text
          x={CARD.x + 40}
          y={CARD.y + 262}
          fontFamily={MONO}
          fontSize={28}
          fontWeight={600}
          fill={colors.ink}
        >
          cache_read_input_tokens
        </text>
      </Fade>
      <Chip
        x={CARD.x + 740}
        y={CARD.y + 252}
        text="0"
        stroke={colors.red}
        color={colors.red}
        amount={usage}
      />
      <Focus
        x={CARD.x + 28}
        y={CARD.y + 215}
        width={CARD.w - 56}
        height={80}
        amount={usageRing}
        radius={16}
      />
    </Stage>
  );
}
