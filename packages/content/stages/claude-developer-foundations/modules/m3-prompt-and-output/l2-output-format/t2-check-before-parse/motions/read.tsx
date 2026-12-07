// 文と動きの対応 (左にコード、右に応答 → 読む処理 → 担当の画面)
// 0 「応答の本文は、text の文字列に入っています。」2 行目を明るくし、応答の札をピンクで囲む。
// 1 「その文字列を、そのまま JSON として読み込みます。」3 行目を明るくし、応答から読む処理へ矢印。
// 2 「本文が途中で切れていると、JSON として読めません。」読む処理が赤くなり「例外」。
// 3 「例外で止まり、担当の画面まで届きません。」4 行目を明るくし、担当の画面に赤の✕。
// 4 「止まった理由は、応答の stop_reason に残っていました。」応答の札の stop_reason の行をピンクで囲む。
// 5 「max_tokens は、上限に届いて切れたという意味です。」同じ行を保つ。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { ParseBox, ResponseCard, StaffBox } from "./lib/flow";
import { Arrow, Stage, colors, progress, useBeats, useTime } from "./lib/kit";

const lines = [
  "const response = await client.messages.create(req);",
  "const text = response.content[0].text;",
  "const data = JSON.parse(text);",
  "showToStaff(data.order_id, data.topic);",
];

export default function Read({ beats }: MotionProps) {
  const at = useBeats(beats, 3);
  const time = useTime();
  return (
    <Stage>
      <CodePane
        lines={lines}
        x={24}
        y={380}
        width={976}
        fontSize={28}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [3] },
          { at: beats[4].start, lines: [1] },
        ]}
        underlines={[
          { line: 1, text: "text", color: colors.user, nth: 2, from: beats[0].start },
          { line: 2, text: "JSON.parse", color: colors.error, from: beats[2].start },
        ]}
      />
      <ResponseCard
        y={230}
        frame={progress(at(0), 0.2, 0.4) * (1 - progress(at(4), 0, 0.3))}
        reasonFrame={progress(at(4), 0.3, 0.4)}
      />
      <Arrow
        from={{ x: 1400, y: 340 }}
        to={{ x: 1400, y: 460 }}
        color={colors.ink}
        draw={progress(at(1), 0.3, 0.5)}
        width={6}
      />
      <ParseBox y={570} amount={progress(at(1), 0, 0.4)} fail={progress(at(2), 0.3, 0.4)} />
      <Arrow
        from={{ x: 1400, y: 630 }}
        to={{ x: 1400, y: 730 }}
        color="#B8B8C0"
        draw={progress(at(3), 0, 0.4)}
        width={5}
      />
      <StaffBox y={820} amount={progress(at(3), 0, 0.4)} dim={progress(at(3), 0.4, 0.4)} />
    </Stage>
  );
}
