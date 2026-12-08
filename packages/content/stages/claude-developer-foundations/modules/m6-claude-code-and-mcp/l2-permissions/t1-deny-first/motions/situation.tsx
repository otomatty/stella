// 文と動きの対応 (左にロボット、中央に 2 つの設定の枠、右に頼みたい命令)
// 0 「注文サポートのリポジトリで、チームは公開のコマンドを禁止しています。」共有の設定の枠が出て、赤い禁止の札が入る。
// 1 「担当者は、試験用の公開だけ、Claude Code に実行させたいと思います。」ロボットと、青い命令の札が出る。
// 2 「自分の設定を使って、どうすればよいでしょうか。」個人の設定の枠 (空) が出て、疑問の印。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Panel, Robot, Tag } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [1.8, 2.4, 1.8]);
  return (
    <Stage>
      <Panel x={420} y={170} w={720} h={300} title="共有の設定" amount={progress(at(0), 0, 0.5)}>
        <Tag
          text="Bash(npm run publish-*)"
          mono
          fill="white"
          color={colors.deny}
          stroke={colors.deny}
          x={780}
          y={345}
          amount={progress(at(0), 0.4, 0.4)}
        />
        <text x={460} y={440} fontSize={26} fill={colors.deny} opacity={progress(at(0), 0.5, 0.4)}>
          拒否
        </text>
      </Panel>
      <Panel
        x={420}
        y={560}
        w={720}
        h={300}
        title="個人の設定"
        amount={progress(at(2), 0, 0.5)}
        stroke={colors.accent}
      >
        <rect
          x={470}
          y={650}
          width={620}
          height={150}
          rx={14}
          fill="none"
          stroke={colors.gray}
          strokeWidth={4}
          strokeDasharray="10 10"
        />
      </Panel>
      <Robot x={40} y={380} size={340} amount={progress(at(1), 0, 0.5)} />
      <Tag
        text="npm run publish-preview"
        mono
        fill={colors.allow}
        color="white"
        stroke={colors.allow}
        x={1500}
        y={420}
        amount={progress(at(1), 0.4, 0.5)}
      />
      <Appear x={1500} y={640} amount={progress(at(2), 0.2, 0.4)}>
        <circle r={70} fill={colors.ask} />
        <text y={32} textAnchor="middle" fontSize={96} fontWeight={600} fill="white">
          ?
        </text>
      </Appear>
    </Stage>
  );
}
