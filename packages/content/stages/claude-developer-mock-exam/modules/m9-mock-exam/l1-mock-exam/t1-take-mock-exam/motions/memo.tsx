// 文と動きの対応 (設問 → 条件 → 戻る単元)
// 0 「迷った設問は、場面の言葉で控えます。」左に「設問 31」の札。
// 1 「設問 31 で見落としたのは、接続できなかった条件です。」矢印と「控える」。中央に「接続できなかった」の札 (紫の下線)。
// (「この教材では、〜誤答分析と呼びます。」は用語の幕。motion の beats には入らない)
// 2 「条件が分かれば、戻る単元が決まります。」2 本目の矢印と「戻る」。
// 3 「戻る先は、ツールの失敗を返す単元です。」右に「失敗を返す」の札。ピンクの枠で囲む。
//
// 主な矩形 [x, y, 幅, 高さ]: 札 3 枚 [130,330,460,300]・[730,330,460,300]・[1330,330,460,300]。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Pill, RightArrow } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

function Card({
  x,
  amount,
  label,
  main,
  size = 56,
  sub,
  frame = 0,
}: {
  x: number;
  amount: number;
  label: string;
  main: string;
  size?: number;
  sub?: string;
  frame?: number;
}) {
  return (
    <Appear x={x} y={480} amount={amount}>
      <rect x={-230} y={-150} width={460} height={300} rx={20} fill={colors.gray} />
      <text x={-190} y={-80} fontSize={30} fill={colors.ink}>
        {label}
      </text>
      <text x={-190} y={25} fontSize={size} fontWeight={700} fill={colors.ink}>
        {main}
      </text>
      {sub ? (
        <text x={-190} y={95} fontSize={28} fill={colors.ink}>
          {sub}
        </text>
      ) : null}
      <rect
        x={-238}
        y={-158}
        width={476}
        height={316}
        rx={26}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={frame}
      />
    </Appear>
  );
}

export default function Memo({ beats }: MotionProps) {
  const at = useBeats(beats, [2.4, 3.4, 2.2, 2.4]);
  return (
    <Stage>
      <Card x={360} amount={progress(at(0), 0, 0.5)} label="間違えた設問" main="設問 31" />
      <RightArrow x0={610} x1={700} y={480} draw={progress(at(1), 0, 0.4)} />
      <Pill
        x={660}
        y={420}
        text="控える"
        font={26}
        fill="white"
        amount={progress(at(1), 0.2, 0.4)}
      />
      <Card
        x={960}
        amount={progress(at(1), 0.4, 0.5)}
        label="見落とした条件"
        main="接続できなかった"
        size={46}
      />
      <rect
        x={776}
        y={524}
        width={368}
        height={6}
        rx={3}
        fill={colors.conn}
        opacity={progress(at(1), 1.0, 0.4)}
      />
      <RightArrow x0={1210} x1={1300} y={480} draw={progress(at(2), 0, 0.4)} />
      <Pill
        x={1260}
        y={420}
        text="戻る"
        font={26}
        fill="white"
        amount={progress(at(2), 0.2, 0.4)}
      />
      <Card
        x={1560}
        amount={progress(at(3), 0, 0.5)}
        label="戻る先"
        main="失敗を返す"
        sub="Claude の基礎と API 開発"
        frame={progress(at(3), 0.6, 0.3)}
      />
    </Stage>
  );
}
