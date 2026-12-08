// 文と動きの対応 (左にコード、右に図。コードの枠は [24,260,976,326]、1 行 45px)
// 0 「記録では、HTTP ステータスが 413 です。」1 行目を明るくし、413 に紫の下線。
// 1 「413 は、リクエスト全体のバイト数が大きすぎるという意味です。」2 行目を明るくする。右に上限の線と、それを超える紫の棒。
// 2 「リクエスト全体は、35 MB でした。」3 行目を明るくし、35 MB に紫の下線。棒の下に「35 MB」の札。
// 3 「文章だけでなく、添付した写真の大きさも含まれます。」2 行目を明るくする。棒が文章 (灰) と写真 12 枚 (青) に分かれる。
// 4 「待ってから送り直しても、リクエストの大きさは変わりません。」棒の下に送り直しの矢印と✕。
// 5 「直す場所は、送るリクエストそのものです。」棒をピンクの枠で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ]: 棒 [1120,485,650,70] (y=520)、上限の線 x=1500。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Loop, Mark } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";
import { SizeBar } from "./lib/size-bar";

const code = ["status: 413", "photos: 12", "request_size: 35 MB", "max_tokens: 512"];

export default function Read413({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [2.4, 4.0, 2.6, 3.4, 3.6, 3.0]);
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={260}
        width={976}
        time={time}
        fontSize={36}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [1, 2] },
          { at: beats[5].start, lines: [0, 1, 2] },
        ]}
        underlines={[
          { line: 0, text: "413", color: colors.violet, from: beats[0].start },
          {
            line: 2,
            text: "35 MB",
            color: colors.violet,
            from: beats[2].start,
            to: beats[3].start,
          },
          { line: 1, text: "12", color: colors.blue, from: beats[3].start },
        ]}
      />
      <SizeBar
        y={520}
        photos={12}
        length={progress(at(1), 0.3, 1.0)}
        split={progress(at(3), 0.2, 0.6)}
        frame={progress(at(5), 0.3, 0.4)}
        limit={progress(at(1), 0, 0.4)}
        label="35 MB"
        labelAmount={progress(at(2), 0.2, 0.4)}
      />
      <Appear x={1445} y={720} amount={progress(at(4), 0.2, 0.5)}>
        <Loop x={0} y={0} draw={progress(at(4), 0.4, 0.6)} r={40} />
        <Mark x={0} y={0} kind="ng" size={46} amount={progress(at(4), 1.2, 0.4)} />
      </Appear>
    </Stage>
  );
}
