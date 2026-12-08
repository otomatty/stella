// 文と動きの対応 (左にコード、右に ResultMessage の札と集計の画面)
// 0 「上限に届くと、集計が途中でも、ResultMessage が届きます。」2 行目を明るくする。札が出て type の行をピンクの枠で囲む。
// 1 「このコードは、type が result なら、完了と表示します。」2〜3 行目を明るくする。札から画面へ矢印、画面に緑の「完了」。
// 2 「ところが、subtype は error_max_turns で、途中で止まった印です。」2〜3 行目は明るいまま。札の subtype の行を赤で囲む。
// 3 「このときの ResultMessage には、result がありません。」4 行目を明るくする。点線の result の行が出て、囲む。
// 4 「画面には完了と出たまま、集計の中身は空です。」3〜4 行目を明るくする。画面の集計の欄をピンクの枠で囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Appear } from "./lib/shared";
import { Arrow, Frame, Pill, Sheet, colors, PANE } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

const code = [
  "for await (const message of stream) {",
  '  if (message.type === "result") {',
  "    markDone();",
  "    showReport(message.result);",
  "  }",
  "}",
];

export default function StoppedAsDone({ beats }: MotionProps) {
  const at = useBeats(beats, [4.4, 3.8, 4.8, 3.6, 3.8]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const sheetRows = [
    { text: 'type: "result"' },
    { text: 'subtype: "error_max_turns"', color: colors.error },
    { text: "result: なし", amount: progress(at(3), 0, 0.4) },
  ];
  return (
    <Stage>
      <CodePane
        lines={code}
        {...PANE}
        y={330}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [1, 2] },
          { at: beats[2].start, lines: [1, 2] },
          { at: beats[3].start, lines: [3] },
          { at: beats[4].start, lines: [2, 3] },
        ]}
      />
      <Sheet
        x={1120}
        y={270}
        width={680}
        title="届いた ResultMessage"
        rows={sheetRows}
        font={30}
        amount={progress(at(0), 0, 0.4)}
        dashedRows={[2]}
      >
        <Frame
          x={12}
          y={22}
          width={656}
          height={48}
          amount={progress(at(0), 0.6, 0.3) * (1 - progress(at(2), 0, 0.2))}
        />
        <Frame
          x={12}
          y={73}
          width={656}
          height={48}
          amount={progress(at(2), 0.4, 0.3) * (1 - progress(at(3), 0, 0.2))}
        />
        <Frame
          x={12}
          y={124}
          width={656}
          height={48}
          amount={progress(at(3), 0.5, 0.3) * (1 - progress(at(4), 0, 0.2))}
        />
      </Sheet>
      <Arrow
        from={{ x: 1460, y: 475 }}
        to={{ x: 1460, y: 535 }}
        color={colors.ink}
        draw={progress(at(1), 0.4, 0.5)}
      />
      <Appear x={1120} y={620} amount={progress(at(1), 0.2, 0.4)}>
        <text x={340} y={-20} textAnchor="middle" fontSize={30} fill={colors.ink}>
          集計の画面
        </text>
        <rect width={680} height={300} rx={20} fill="white" stroke={colors.ink} strokeWidth={5} />
        <rect
          x={26}
          y={130}
          width={628}
          height={140}
          rx={14}
          fill="none"
          stroke={colors.gray}
          strokeWidth={4}
          strokeDasharray="10 8"
        />
        <text
          x={340}
          y={212}
          textAnchor="middle"
          fontSize={34}
          fontWeight={600}
          fill={colors.ink}
          opacity={0.5}
        >
          集計の結果
        </text>
        <Frame x={16} y={120} width={648} height={160} amount={progress(at(4), 0.4, 0.3)} />
      </Appear>
      <Pill
        x={1250}
        y={696}
        text="完了"
        color={colors.ok}
        solid
        font={40}
        amount={progress(at(1), 0.8, 0.4)}
      />
    </Stage>
  );
}
