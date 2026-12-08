// 文と動きの対応 (左にコード、右に図)
// 0 「自作アプリが送ったのは、この 1 件だけです。」4 行目を明るくし、右に青い発言の札。
// 1 「いつもの形式で、という言葉だけを送っています。」content の文字列に青の下線。
// 2 「返ってきたのは、メモの内容を尋ねる応答でした。」応答の札と、見出し 2 つの点線の枠に ✕。
// 3 「形式の指定は、リクエストのどこにもありません。」コード全体を明るくする。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { PANE, sent } from "./lib/code-lines";
import { Card, colors, Mark } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Sent({ beats }: MotionProps) {
  const at = useBeats(beats);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <CodePane
        lines={sent}
        {...PANE}
        time={time}
        lit={[
          { at: beats[0].start, lines: [2, 3] },
          { at: beats[1].start, lines: [3] },
          { at: beats[3].start, lines: [0, 1, 2, 3, 4, 5] },
        ]}
        underlines={[{ line: 3, text: "いつもの形式で", color: colors.user, from: beats[1].start }]}
      />
      <Card
        x={1470}
        y={330}
        w={560}
        font={30}
        color={colors.user}
        label="送った発言"
        lines={["いつもの形式で"]}
        amount={progress(at(0), 0.1, 0.4)}
      />
      <Card
        x={1470}
        y={600}
        w={560}
        font={30}
        color={colors.ink}
        label="返ってきた応答"
        lines={["メモの内容を教えてください"]}
        amount={progress(at(2), 0, 0.4)}
      />
      {["担当者", "期限"].map((name, i) => (
        <Appear key={name} x={1290 + i * 360} y={800} amount={progress(at(2), 0.5, 0.4)}>
          <rect
            x={-150}
            y={-45}
            width={300}
            height={90}
            rx={14}
            fill="white"
            stroke={colors.gray}
            strokeWidth={5}
            strokeDasharray="8 8"
          />
          <text textAnchor="middle" y={11} fontSize={30} fontWeight={600} fill={colors.gray}>
            {`${name}の見出し`}
          </text>
          <Mark x={150} y={-45} ok={false} size={22} />
        </Appear>
      ))}
    </Stage>
  );
}
