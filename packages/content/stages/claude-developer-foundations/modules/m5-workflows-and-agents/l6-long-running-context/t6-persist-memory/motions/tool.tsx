// 文と動きの対応 (左にコード 3 行、右に Claude・アプリ・/memories)
// 0 「記憶用の道具を、tools に入れます。」右上に青の Claude と紫の「memory」の札。
// 1 「type は、memory_20250818 です。」2 行目の memory_20250818 に下線。
// 2 「name は、memory にします。」2 行目の "memory" に下線。
// 3 「Claude は、メモリーのフォルダーを見たいと頼みます。」Claude から下へ矢印と「view /memories」、アプリの札。
// 4 「アプリが、ファイルを読み、結果を返します。」アプリから /memories へ矢印、結果が Claude へ戻る。
// (メモリーツールの語を言う文は用語の文なので、動きの番号には含まれない)
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Blk, colors, progress, Stage, useBeats, useSeconds } from "./lib/kit";

const LINES = ["tools=[", '    {"type": "memory_20250818", "name": "memory"},', "]"];
const X = 1100;
const W = 700;

export default function Tool({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const claude = progress(at(0), 0, 0.5);
  const chip = progress(at(0), 0.4, 0.4);
  const ask = progress(at(3), 0, 0.5);
  const app = progress(at(3), 0.4, 0.4);
  const read = progress(at(4), 0, 0.5);
  const back = progress(at(4), 0.5, 0.5);
  const decide = progress(at(4), 0.8, 0.4);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={400}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1, 2] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [1] },
        ]}
        underlines={[
          {
            line: 1,
            text: "memory_20250818",
            color: colors.violet,
            from: beats[1].start,
            to: beats[2].start,
          },
          {
            line: 1,
            text: '"memory"',
            color: colors.blue,
            from: beats[2].start,
            to: beats[3].start,
          },
        ]}
      />
      <Blk
        x={X}
        y={170}
        w={W}
        h={90}
        lines={["Claude"]}
        fill={colors.blue}
        ink="white"
        amount={claude}
      />
      <Blk
        x={X}
        y={275}
        w={330}
        h={60}
        lines={["memory"]}
        mono
        font={26}
        fill={colors.violet}
        ink="white"
        amount={chip}
      />
      <Arrow
        from={{ x: X + 560, y: 345 }}
        to={{ x: X + 560, y: 470 }}
        amount={ask}
        color={colors.blue}
      />
      <Blk
        x={X + 20}
        y={385}
        w={500}
        h={56}
        lines={["view /memories"]}
        mono
        font={24}
        fill={colors.soft}
        amount={ask}
      />
      <Blk
        x={X}
        y={480}
        w={W}
        h={90}
        lines={["あなたのアプリ"]}
        fill={colors.violet}
        ink="white"
        amount={app}
        focus={decide}
      />
      <Arrow
        from={{ x: X + 560, y: 580 }}
        to={{ x: X + 560, y: 710 }}
        amount={read}
        color={colors.violet}
      />
      <Blk
        x={X}
        y={720}
        w={W}
        h={90}
        lines={["/memories"]}
        mono
        fill="white"
        stroke={colors.violet}
        ink={colors.violet}
        amount={read}
      />
      <Arrow
        from={{ x: X + 120, y: 470 }}
        to={{ x: X + 120, y: 345 }}
        amount={back}
        color={colors.violet}
        dashed
      />
    </Stage>
  );
}
