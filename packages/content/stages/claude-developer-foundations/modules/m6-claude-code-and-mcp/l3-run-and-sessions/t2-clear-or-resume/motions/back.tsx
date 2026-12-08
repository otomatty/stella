// 文と動きの対応 (左にコード、右に保存された会話)
// 0 「翌日は、在庫テストの調査に戻ります。」棚に 2 つの会話。在庫テストの調査をピンクの枠で囲む。
// 1 「いちばん新しいのは、利用ガイドの会話です。」利用ガイドに「直近」の札。
// 2 「直近を開く指定は、その最新の会話を開きます。」1 行目を明るくし -c に紫の下線。利用ガイドへ紫の矢印。
// 3 「開くのは利用ガイドで、調査の会話ではありません。」矢印に ✕。
// 4 「選んで開くには、選ぶ指定か、会話中の切り替えを使います。」2・3 行目を明るくし、青い矢印が在庫テストの調査へ。
// 5 「在庫テストの調査の会話で、続きができます。」在庫テストの調査に ○。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Chip, Cross, Panel, Ring, colors, textWidth } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useTime } from "./lib/shared";

export const lines = ["claude -c", "claude -r", "/resume"];

export default function Back({ beats }: MotionProps) {
  const at = useBeats(beats);
  const time = useTime();
  const frameW = textWidth("在庫テストの調査", 38) + 48 + 24;
  return (
    <Stage>
      <CodePane
        lines={lines}
        x={24}
        y={380}
        width={440}
        fontSize={44}
        time={time}
        lit={[
          { at: beats[2].start, lines: [0] },
          { at: beats[4].start, lines: [1, 2] },
        ]}
        underlines={[
          { line: 0, text: "-c", color: colors.violet, from: beats[2].start },
          { line: 1, text: "-r", color: colors.blue, from: beats[4].start },
          { line: 2, text: "/resume", color: colors.blue, from: beats[4].start },
        ]}
      />
      <Panel
        x={780}
        y={280}
        width={1100}
        height={400}
        title="保存された会話"
        dashed
        amount={progress(at(0), 0, 0.4)}
      >
        <g />
      </Panel>
      <Chip
        left
        x={840}
        y={400}
        text="利用ガイド"
        color={colors.violet}
        font={38}
        amount={progress(at(0), 0.1, 0.4)}
      />
      <Chip
        left
        x={840}
        y={570}
        text="在庫テストの調査"
        color={colors.blue}
        font={38}
        amount={progress(at(0), 0.2, 0.4)}
      />
      <Appear x={828} y={570 - 36 - 12} amount={progress(at(0), 0.6, 0.4)}>
        <rect
          width={frameW}
          height={96}
          rx={22}
          fill="none"
          stroke={colors.accent}
          strokeWidth={5}
          opacity={1 - progress(at(1), 0, 0.3)}
        />
      </Appear>
      <Chip
        left
        x={1250}
        y={400}
        text="直近"
        color="#8A8A96"
        font={34}
        amount={progress(at(1), 0, 0.4)}
      />
      <Arrow
        from={{ x: 490, y: 441 }}
        to={{ x: 820, y: 408 }}
        color={colors.violet}
        draw={progress(at(2), 0.2, 0.5)}
      />
      <Cross x={655} y={424} amount={progress(at(3), 0, 0.3)} size={26} />
      <Arrow
        from={{ x: 490, y: 507 }}
        to={{ x: 820, y: 560 }}
        color={colors.blue}
        draw={progress(at(4), 0, 0.5)}
      />
      <Arrow
        from={{ x: 490, y: 573 }}
        to={{ x: 820, y: 584 }}
        color={colors.blue}
        draw={progress(at(4), 0.7, 0.5)}
      />
      <Ring x={1255} y={570} amount={progress(at(5), 0, 0.3)} size={28} />
    </Stage>
  );
}
