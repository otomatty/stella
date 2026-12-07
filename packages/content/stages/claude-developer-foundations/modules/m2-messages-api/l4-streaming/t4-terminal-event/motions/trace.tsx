// 文と動きの対応 (左にコード、右にイベントの並び)
// 0 「届いたイベントを、上から順にたどります。」1 行目を明るくし、イベントの札が 5 枚出る。
// 1 「本文が届くあいだは、受信を続けます。」1 行目のまま、content_block_delta の札を囲む。「受信中」の札。
// 2 「content_block_stop が届くと、コードは「完了」と出します。」2・3 行目を明るくし、content_block_stop の札を囲み、「完了」に変わる。
// (用語「message_stop」の文は共通処理が重ねて出すので、この部品の beats には入らない。以降の番号は beats の添字)
// 3 「ところが、このあとにも、イベントが続いています。」message_delta・message_stop の札を囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, colors, EventCard, progress, Stage, useBeats, useTime } from "./lib/kit";
import { EVENTS } from "./lib/data";
import { WRONG } from "./lib/wrong";

export default function Trace({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 4.0, 5.0, 4.0]);
  const time = useTime();
  const done = progress(at(2), 0.5, 0.3);
  return (
    <Stage>
      <CodePane
        lines={WRONG}
        x={24}
        y={330}
        width={1010}
        fontSize={30}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[2].start, lines: [1, 2] },
          { at: beats[3].start, lines: [0] },
        ]}
        underlines={[
          { line: 1, text: "content_block_stop", color: colors.assistant, from: beats[2].start },
        ]}
      />
      {EVENTS.map((e, i) => (
        <EventCard
          key={e}
          x={1090}
          y={150 + i * 100}
          w={780}
          label={e}
          amount={progress(at(0), 0.2 + i * 0.3, 0.35)}
          frame={
            i === 1
              ? progress(at(1), 0.3, 0.3) * (1 - progress(at(2), 0, 0.2))
              : i === 2
                ? progress(at(2), 0.2, 0.3) * (1 - progress(at(3), 0, 0.2))
                : i >= 3
                  ? progress(at(3), 0.3, 0.3)
                  : 0
          }
        />
      ))}
      <Chip
        x={1480}
        y={760}
        text={done > 0.5 ? "完了" : "受信中"}
        color={done > 0.5 ? colors.ok : colors.user}
        solid
        font={40}
        amount={progress(at(1), 0, 0.4)}
      />
    </Stage>
  );
}
