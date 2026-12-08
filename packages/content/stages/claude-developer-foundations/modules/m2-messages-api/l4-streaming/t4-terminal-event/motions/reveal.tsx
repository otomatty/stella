// 文と動きの対応 (左にコード、右にイベントの並び)
// 0 「message_delta には、stop_reason が入っています。」message_delta の札を囲み、max_tokens の値を出す。
// 1 「この下書きは、上限で切れたのに「完了」と出ています。」3 行目を明るくし、「完了」の札に ✕。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, colors, Cross, EventCard, progress, Stage, useBeats, useTime } from "./lib/kit";
import { EVENTS } from "./lib/data";
import { WRONG } from "./lib/wrong";

export default function Reveal({ beats }: MotionProps) {
  const at = useBeats(beats, [4.2, 5.0]);
  const time = useTime();
  return (
    <Stage>
      <CodePane
        lines={WRONG}
        x={24}
        y={330}
        width={1010}
        fontSize={30}
        time={time}
        lit={[{ at: beats[1].start, lines: [1, 2] }]}
      />
      {EVENTS.map((e, i) => (
        <EventCard
          key={e}
          x={1090}
          y={150 + i * 100}
          w={780}
          label={e}
          sub={i === 3 ? "stop_reason: max_tokens" : undefined}
          subColor={colors.error}
          frame={i === 3 ? progress(at(0), 0.2, 0.3) * (1 - progress(at(1), 0, 0.2)) : 0}
        />
      ))}
      <Chip x={1480} y={760} text="完了" color={colors.ok} solid font={40} />
      <Cross x={1700} y={760} size={28} amount={progress(at(1), 0.8, 0.3)} />
      <Chip
        x={1480}
        y={850}
        text="上限で切れていた"
        color={colors.error}
        font={30}
        amount={progress(at(1), 1.2, 0.4)}
      />
    </Stage>
  );
}
