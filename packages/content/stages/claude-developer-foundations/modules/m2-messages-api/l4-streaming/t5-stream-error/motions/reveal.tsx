// 文と動きの対応 (左にコード、右にイベントの並び)
// 0 「受信したイベントの中に、error というイベントがありました。」1・2 行目を明るくし、右に error の札が出る。
// (用語「error イベント」の文は共通処理が重ねて出すので、この部品の beats には入らない。以降の番号は beats の添字)
// 1 「type が error なら、ストリームの途中で失敗しています。」3 行目を明るくする。
// 2 「原因は、その中の error.type に入っています。」4・5 行目を明るくし、error.type の札が出る。
// 3 「overloaded_error は、API の混雑を表します。」5 行目を明るくし、「API の混雑」の札。
// 4 「HTTP の 200 は、受信を始めた時点の結果です。」先頭に「HTTP 200」の札が出る。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, colors, EventCard, progress, Stage, useBeats, useTime } from "./lib/kit";
import { ERROR_EVENT } from "./lib/data";

export default function Reveal({ beats }: MotionProps) {
  const at = useBeats(beats, [4.6, 4.4, 4.0, 4.6, 4.6]);
  const time = useTime();
  return (
    <Stage>
      <CodePane
        lines={ERROR_EVENT}
        x={24}
        y={250}
        width={1010}
        fontSize={30}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [3, 4] },
          { at: beats[3].start, lines: [4] },
        ]}
        underlines={[
          { line: 4, text: "overloaded_error", color: colors.error, from: beats[3].start },
        ]}
      />
      <EventCard
        x={1090}
        y={150}
        label="HTTP 200"
        sub="受信の開始"
        color={colors.ink}
        amount={progress(at(4), 0.2, 0.4)}
        frame={progress(at(4), 0.5, 0.3)}
      />
      <EventCard
        x={1090}
        y={260}
        label="本文の続き"
        sub="返品の"
        color={colors.user}
        amount={progress(at(0), 0, 0.01)}
      />
      <EventCard
        x={1090}
        y={370}
        label="本文の続き"
        sub="手順は、"
        color={colors.user}
        amount={progress(at(0), 0, 0.01)}
      />
      <EventCard
        x={1090}
        y={480}
        label="error"
        color={colors.error}
        amount={progress(at(0), 0.4, 0.4)}
        frame={progress(at(1), 0.3, 0.3) * (1 - progress(at(2), 0, 0.2))}
      />
      <EventCard
        x={1090}
        y={620}
        label="error.type"
        sub="overloaded_error"
        color={colors.error}
        amount={progress(at(2), 0.4, 0.4)}
        frame={progress(at(2), 0.7, 0.3) * (1 - progress(at(3), 0, 0.2))}
      />
      <Chip
        x={1480}
        y={790}
        text="API の混雑"
        color={colors.error}
        solid
        font={36}
        amount={progress(at(3), 0.8, 0.4)}
      />
    </Stage>
  );
}
