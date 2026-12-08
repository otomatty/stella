// 文と動きの対応 (左にコード、右に利用者ごとの保存場所)
// 0 「アプリを使う人は、利用者ごとに違います。」U17 と U24 の枠が出る。
// 1 「ログイン中の利用者と会話の ID で、本人の履歴を選びます。」1 行目を明るくし、U17 の枠にピンクの枠。
// 2 「添付は、本人のファイルに対応する file_id を引きます。」2 行目を明るくし、U17 の枠の file_id の札を強調。
// 3 「U17 が選んだ 2 番なら、file_17_2 です。」file_17_2 の札にピンクの枠。
// 4 「U24 の file_24_2 は、使いません。」U24 の枠を薄くし ✕。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { lookup, PANE } from "./lib/code-lines";
import { Shelf } from "./lib/history";
import { Card, colors, Mark } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

function FileChip({
  x,
  y,
  text,
  amount,
  frame = 0,
  opacity = 1,
}: {
  x: number;
  y: number;
  text: string;
  amount: number;
  frame?: number;
  opacity?: number;
}) {
  return (
    <Card
      x={x}
      y={y}
      w={330}
      font={26}
      mono
      color={colors.system}
      lines={[text]}
      amount={amount}
      frame={frame}
      opacity={opacity}
    />
  );
}

export default function PerUser({ beats }: MotionProps) {
  const at = useBeats(beats);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const shelves = progress(at(0), 0, 0.5);
  const other = 1 - 0.65 * progress(at(4), 0, 0.4);
  return (
    <Stage>
      <CodePane
        lines={lookup}
        {...PANE}
        y={380}
        time={time}
        lit={[
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [1] },
        ]}
        underlines={[
          { line: 0, text: "userId", color: colors.user, from: beats[1].start },
          { line: 1, text: "files", color: colors.system, from: beats[2].start },
        ]}
      />
      <Shelf
        x={1280}
        y={500}
        w={400}
        h={560}
        label="U17 の保存"
        amount={shelves}
        frame={progress(at(1), 0.2, 0.3)}
      />
      <Shelf x={1700} y={500} w={380} h={560} label="U24 の保存" amount={shelves} opacity={other} />
      <Card
        x={1280}
        y={440}
        w={330}
        font={26}
        color={colors.user}
        lines={["履歴 返品の会話"]}
        amount={shelves}
      />
      <FileChip x={1280} y={580} text="1 → file_17_1" amount={shelves} />
      <FileChip
        x={1280}
        y={690}
        text="2 → file_17_2"
        amount={shelves}
        frame={progress(at(3), 0.2, 0.3)}
      />
      <Card
        x={1700}
        y={440}
        w={330}
        font={26}
        color={colors.user}
        lines={["履歴 配送の会話"]}
        amount={shelves}
        opacity={other}
      />
      <FileChip x={1700} y={690} text="2 → file_24_2" amount={shelves} opacity={other} />
      <Mark x={1850} y={690} ok={false} amount={progress(at(4), 0.2, 0.3)} size={22} />
    </Stage>
  );
}
