// 文と動きの対応 (左にコード、右に図)
// 0 「アプリを作った人の方針は、system に書きます。」2 行目を明るくし system に紫の下線。紫の札 (アプリの方針)。
// (用語「運用者」の文は共通処理が重ねて出す。以降は beats の添字。札の名前を「運用者の指示」へ替える)
// 1 「利用者の頼みは、messages の user の発言に入ります。」4 行目を明るくし user に青の下線。青の札。
// 2 「user の発言は、利用者の言葉として読まれます。」青い札の名前が「利用者の言葉」。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { PANE, request } from "./lib/code-lines";
import { colors } from "./lib/parts";
import { SystemCard, UserCard } from "./lib/request-cards";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Where({ beats }: MotionProps) {
  const at = useBeats(beats);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <CodePane
        lines={request}
        {...PANE}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [3, 4] },
        ]}
        underlines={[
          { line: 1, text: "system", color: colors.system, from: beats[0].start },
          { line: 3, text: '"user"', color: colors.user, from: beats[1].start },
        ]}
      />
      <SystemCard
        label={time > beats[0].end + 0.2 ? "運用者の指示" : "アプリの方針"}
        amount={progress(at(0), 0, 0.4)}
      />
      <UserCard
        label={at(2) >= 0 ? "利用者の言葉" : "利用者の頼み"}
        amount={progress(at(1), 0, 0.4)}
        frame={progress(at(2), 0.1, 0.3)}
      />
    </Stage>
  );
}
