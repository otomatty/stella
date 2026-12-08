// 文と動きの対応 (左にロボットの机、右にリクエストの行・費用の棒・エラーの札)
// 0 「注文サポートの規則に、cache_control を付けました。」机が出て、青の規則 (ピンクの破線の枠) と紫の質問。
// 1 「ところが、費用は同じままでした。」「付ける前」「付けた後」の灰色の棒が同じ高さで出る。
// 2 「エラーも、出ていません。」右に緑の枠の「エラーなし」の札。
// 3 「キャッシュが効いたかどうかを、確かめたいと思います。」青の規則をピンクの枠で囲む。
// 4 「どこを見ればよいでしょうか。」疑問の印。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { GREEN } from "../../../../../../../remotion/lib/kit";
import { Desk } from "./lib/desk";
import { colors, Focus, Question, Tile } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const BASE = 840;

function Bar({ x, label, amount }: { x: number; label: string; amount: number }) {
  return (
    <Appear x={0} y={0} amount={amount}>
      <rect x={x - 75} y={BASE - 220} width={150} height={220} rx={12} fill={colors.gray} />
      <text
        x={x}
        y={BASE + 44}
        textAnchor="middle"
        fontSize={28}
        fontWeight={600}
        fill={colors.ink}
      >
        {label}
      </text>
    </Appear>
  );
}

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [3.0, 2.6, 2.0, 3.4, 1.6]);
  const check = progress(at(3), 0, 0.4) * (1 - progress(at(4), 0.6, 0.3));
  return (
    <Stage>
      <Appear x={330} y={800} amount={progress(at(0), 0, 0.5)}>
        <Desk />
      </Appear>
      <Tile
        x={1250}
        y={300}
        w={340}
        h={110}
        fill={colors.fixed}
        lines={["規則"]}
        font={32}
        amount={progress(at(0), 0.5, 0.5)}
      />
      <Focus
        x={1080}
        y={245}
        width={340}
        height={110}
        amount={progress(at(0), 1.1, 0.5)}
        dashed
        radius={20}
      />
      <Tile
        x={1565}
        y={300}
        w={190}
        h={110}
        fill={colors.varying}
        lines={["質問"]}
        font={28}
        amount={progress(at(0), 1.5, 0.5)}
      />
      <text
        x={1310}
        y={570}
        textAnchor="middle"
        fontSize={28}
        fontWeight={600}
        fill={colors.ink}
        opacity={progress(at(1), 0, 0.4)}
      >
        費用
      </text>
      <Bar x={1200} label="付ける前" amount={progress(at(1), 0.1, 0.4)} />
      <Bar x={1420} label="付けた後" amount={progress(at(1), 0.8, 0.4)} />
      <Appear x={1730} y={720} amount={progress(at(2), 0, 0.5)}>
        <rect
          x={-110}
          y={-70}
          width={220}
          height={140}
          rx={16}
          fill="white"
          stroke={GREEN}
          strokeWidth={6}
        />
        <text y={-6} textAnchor="middle" fontSize={32} fontWeight={600} fill={colors.ink}>
          エラー
        </text>
        <text y={40} textAnchor="middle" fontSize={32} fontWeight={600} fill={GREEN}>
          なし
        </text>
      </Appear>
      <Focus x={1080} y={245} width={340} height={110} amount={check} radius={20} />
      <Question x={1470} y={190} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
