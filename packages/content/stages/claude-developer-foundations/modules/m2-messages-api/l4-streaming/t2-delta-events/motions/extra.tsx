// 文と動きの対応 (左にイベントの並び、右に画面・止まった理由)
// 0 「途中には、ping のようなイベントも混ざります。」4 行目を明るくし、ping の札が出る。
// 1 「知らない種類のイベントは、読み飛ばします。」ping の札に「読み飛ばす」が付いて薄くなる。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  Chip,
  colors,
  MONO,
  progress,
  Screen,
  Stage,
  typed,
  useBeats,
  useTime,
} from "./lib/kit";
import { EVENT_LINES } from "./lib/data";

export default function Extra({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.4]);
  const time = useTime();
  return (
    <Stage>
      <CodePane
        lines={EVENT_LINES}
        x={24}
        y={250}
        width={760}
        fontSize={34}
        time={time}
        lit={[{ at: beats[0].start, lines: [3] }]}
      />
      <Chip x={1380} y={220} text="終了" color={colors.ink} solid font={34} />
      <Screen
        x={920}
        y={320}
        w={900}
        h={260}
        lines={typed(28)}
        note="閉じた"
        noteColor={colors.ink}
      />
      <Appear x={920} y={640} amount={1}>
        <rect width={900} height={96} rx={18} fill={colors.gray} />
        <text
          x={36}
          y={64}
          fontSize={38}
          fontWeight={700}
          fontFamily={MONO}
          fill={colors.assistant}
        >
          {'stop_reason: "end_turn"'}
        </text>
      </Appear>
      <Chip
        x={1100}
        y={850}
        text="ping"
        color={colors.accent}
        mono
        font={34}
        amount={progress(at(0), 0.3, 0.4)}
        opacity={1 - 0.6 * progress(at(1), 0.8, 0.4)}
      />
      <Chip
        x={1450}
        y={850}
        text="読み飛ばす"
        color={colors.ink}
        amount={progress(at(1), 0.3, 0.4)}
      />
    </Stage>
  );
}
