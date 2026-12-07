// 文と動きの対応 (左にロボット、中央に相談票、右に編集したくないファイル)
// 0 「決済の不具合の原因を、Claude Code で調べています。」ロボットが出る。
// 1 「相談票で承認されたのは、原因の調査と修正案の作成だけです。」相談票の枠が出て、承認済みの行 (緑の ✓)、承認待ちの行が入る。
// 2 「調査のあいだは、決済のファイルを編集させたくないと思います。」右にファイルの枠と「編集」の札、赤の ✕。
// 3 「どうすればよいでしょうか。」疑問の印。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Check, colors, Panel, Robot, Tag } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { Cross } from "./lib/parts";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [2.4, 3.2, 3.2, 1.2]);
  return (
    <Stage>
      <Robot x={40} y={330} size={340} amount={progress(at(0), 0, 0.5)} />
      <Panel x={420} y={220} w={760} h={420} title="相談票 PAY-14" amount={progress(at(1), 0, 0.5)}>
        <Check x={480} y={360} size={20} amount={progress(at(1), 0.4, 0.3)} />
        <text
          x={520}
          y={350}
          fontSize={28}
          fontWeight={600}
          fill={colors.green}
          opacity={progress(at(1), 0.4, 0.3)}
        >
          承認済み
        </text>
        <text x={520} y={400} fontSize={28} fill={colors.ink} opacity={progress(at(1), 0.4, 0.3)}>
          原因の調査と修正案の作成
        </text>
        <rect
          x={470}
          y={440}
          width={660}
          height={2}
          fill={colors.gray}
          opacity={progress(at(1), 0.8, 0.3)}
        />
        <text
          x={520}
          y={500}
          fontSize={28}
          fontWeight={600}
          fill="#8A8A94"
          opacity={progress(at(1), 0.9, 0.3)}
        >
          承認待ち
        </text>
        <text
          x={520}
          y={550}
          fontFamily='"JetBrains Mono", monospace'
          fontSize={28}
          fill={colors.ink}
          opacity={progress(at(1), 0.9, 0.3)}
        >
          src/checkout.ts の変更
        </text>
      </Panel>
      <Panel
        x={1300}
        y={300}
        w={560}
        h={300}
        title="決済のファイル"
        amount={progress(at(2), 0, 0.5)}
      >
        <Tag text="編集" x={1580} y={460} amount={progress(at(2), 0.4, 0.4)} />
        <Cross x={1720} y={460} size={30} amount={progress(at(2), 0.9, 0.3)} />
      </Panel>
      <Appear x={1580} y={760} amount={progress(at(3), 0.1, 0.4)}>
        <circle r={70} fill={colors.ask} />
        <text y={32} textAnchor="middle" fontSize={96} fontWeight={600} fill="white">
          ?
        </text>
      </Appear>
    </Stage>
  );
}
