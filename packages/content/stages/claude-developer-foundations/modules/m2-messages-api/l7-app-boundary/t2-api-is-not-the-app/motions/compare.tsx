// 文と動きの対応 (左に claude.ai の窓、右に API のリクエスト)
// 0 「claude.ai は、会話の開始時に、アプリの指示を付けています。」左の窓に紫の「アプリの指示」の札。
// 1 「この指示の更新は、API には適用されません。」右の窓に点線の空の枠と ✕。
// 2 「API に届くのは、アプリが書いたリクエストだけです。」右の窓に青い「いつもの形式で」。
// 3 「必要な指示と資料は、自作アプリが入れます。」右の窓の空の枠にピンクの枠。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Browser, Card, Chip, colors, Mark } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Compare({ beats }: MotionProps) {
  const at = useBeats(beats);
  const slot = progress(at(1), 0, 0.4);
  return (
    <Stage>
      <Browser x={480} y={500} w={800} h={620} title="claude.ai">
        <Card
          x={0}
          y={-120}
          w={520}
          font={30}
          color={colors.system}
          lines={["アプリの指示"]}
          amount={progress(at(0), 0.1, 0.5)}
        />
        <Chip x={0} y={100} text="いつもの形式で" color={colors.user} solid />
      </Browser>
      <Browser x={1440} y={500} w={800} h={620} title="API のリクエスト">
        <Appear x={0} y={-120} amount={slot}>
          <rect
            x={-260}
            y={-49}
            width={520}
            height={98}
            rx={16}
            fill="white"
            stroke={colors.system}
            strokeWidth={5}
            strokeDasharray="10 8"
            opacity={0.5}
          />
          <rect
            x={-270}
            y={-59}
            width={540}
            height={118}
            rx={22}
            fill="none"
            stroke={colors.accent}
            strokeWidth={4}
            opacity={progress(at(3), 0.1, 0.3)}
          />
          <text textAnchor="middle" y={11} fontSize={30} fontWeight={600} fill={colors.gray}>
            アプリの指示なし
          </text>
        </Appear>
        <Mark x={290} y={-120} ok={false} amount={slot} size={24} />
        <Chip
          x={0}
          y={100}
          text="いつもの形式で"
          color={colors.user}
          solid
          amount={progress(at(2), 0, 0.4)}
        />
      </Browser>
    </Stage>
  );
}
