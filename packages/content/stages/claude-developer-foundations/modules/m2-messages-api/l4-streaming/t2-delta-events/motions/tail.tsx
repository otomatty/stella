// 文と動きの対応 (左にイベントの並び、右に画面・止まった理由)
// 0 「止まった理由は、message_delta の stop_reason に入っています。」6 行目を明るくし、理由の札が出る。
// 1 「message_stop で、ストリームが終わります。」7 行目を明るくし、「受信中」が「終了」に変わる。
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
import { TAIL_LINES } from "./lib/data";

export default function Tail({ beats }: MotionProps) {
  const at = useBeats(beats, [4.4, 3.2]);
  const time = useTime();
  const done = progress(at(1), 0.3, 0.3);
  return (
    <Stage>
      <CodePane
        lines={TAIL_LINES}
        x={24}
        y={250}
        width={760}
        fontSize={34}
        time={time}
        lit={[
          { at: beats[0].start, lines: [5] },
          { at: beats[1].start, lines: [6] },
        ]}
      />
      <Chip
        x={1380}
        y={220}
        text={done > 0.5 ? "終了" : "受信中"}
        color={done > 0.5 ? colors.ink : colors.user}
        solid
        font={34}
      />
      <Screen
        x={920}
        y={320}
        w={900}
        h={260}
        lines={typed(28)}
        note="閉じた"
        noteColor={colors.ink}
      />
      <Appear x={920} y={640} amount={progress(at(0), 0.3, 0.4)}>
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
    </Stage>
  );
}
