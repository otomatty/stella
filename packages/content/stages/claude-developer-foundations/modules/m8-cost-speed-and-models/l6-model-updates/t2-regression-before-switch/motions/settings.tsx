// 文と動きの対応 (候補の設定の札と、切り替えの順。1 文で動かすのは 1 か所)
// 0 「候補では、effort の値を決めて、明示します。」「候補の設定」の札に、紫の ID の札と「effort」「medium」。
// 1 「費用と応答時間は、その値で測り直します。」effort の値の札をピンクの枠で囲む。
// 2 「本番の通信を切り替えるのは、開発の環境で試したあとです。」下に「開発の環境で試す」→「本番の切り替え」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Card, colors, Focus, IdChip, Label, NEW_ID } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Settings({ beats }: MotionProps) {
  const at = useBeats(beats);
  const card = progress(at(0), 0, 0.5);
  const flow = progress(at(2), 0, 0.5);
  return (
    <Stage>
      <Card x={420} y={180} w={1080} h={340} amount={card}>
        <Label x={470} y={244} size={30} fill={colors.mute}>
          候補の設定
        </Label>
        <Label x={470} y={354} size={34} mono>
          model
        </Label>
        <Label x={470} y={454} size={34} mono>
          effort
        </Label>
      </Card>
      <IdChip
        text={NEW_ID}
        x={1070}
        y={342}
        fill={colors.next}
        font={34}
        amount={progress(at(0), 0.15, 0.4)}
      />
      <IdChip
        text="medium"
        x={1070}
        y={442}
        fill={colors.next}
        font={34}
        amount={progress(at(0), 0.3, 0.4)}
      />
      <Focus
        x={950}
        y={407}
        width={240}
        height={70}
        amount={progress(at(1), 0.3, 0.3) * (1 - progress(at(2), 0, 0.2))}
      />
      <Appear x={620} y={770} amount={flow}>
        <rect x={-260} y={-45} width={520} height={90} rx={16} fill={colors.soft} />
        <text y={12} textAnchor="middle" fontSize={36} fontWeight={600}>
          開発の環境で試す
        </text>
      </Appear>
      <Arrow x1={900} x2={1030} y={770} amount={flow} />
      <Appear x={1330} y={770} amount={flow}>
        <rect x={-290} y={-45} width={580} height={90} rx={16} fill={colors.soft} />
        <text y={12} textAnchor="middle" fontSize={36} fontWeight={600}>
          本番の切り替え
        </text>
      </Appear>
    </Stage>
  );
}
