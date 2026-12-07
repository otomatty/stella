// 文と動きの対応 (3 つの縮め方を縦に並べる)
// 0 「圧縮の始め方は、2 つあります。」上の 2 行が出る。
// 1 「自分で頼むと、いつ縮めるかをアプリが決めます。」1 行目を囲む。
// 2 「しきい値で始めると、決めた量に届いたとき API が縮めます。」2 行目を囲む。
// 3 「要約せずに消す方法もあります。」3 行目が出る。
// (term の文「この方法を、コンテキストの編集と呼びます。」は部品の beats に入らない。3 の文の終わりから 3 行目を囲む)
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Blk, colors, progress, Stage, useBeats } from "./lib/kit";

const ROWS = [
  { name: "自分で頼む", who: "いつ縮めるかを、アプリが決める", fill: colors.violet },
  { name: "しきい値で始める", who: "決めた量に届いたとき、API が縮める", fill: colors.violet },
  { name: "決まりで消す", who: "要約せずに、古いものを決まりで消す", fill: colors.gray },
];

export default function Others({ beats }: MotionProps) {
  const at = useBeats(beats);
  const shown = [progress(at(0), 0, 0.4), progress(at(0), 0.3, 0.4), progress(at(3), 0, 0.4)];
  const focus = [
    progress(at(1), 0, 0.3) * (1 - progress(at(2), 0, 0.3)),
    progress(at(2), 0, 0.3) * (1 - progress(at(3), 0, 0.3)),
    progress(at(3), 0.8, 0.3),
  ];
  return (
    <Stage>
      {ROWS.map((row, i) => (
        <g key={row.name}>
          <Blk
            x={160}
            y={220 + i * 220}
            w={520}
            h={130}
            lines={[row.name]}
            font={36}
            fill={row.fill}
            ink={row.fill === colors.gray ? colors.ink : "white"}
            amount={shown[i]}
            focus={focus[i]}
          />
          <Blk
            x={740}
            y={220 + i * 220}
            w={1020}
            h={130}
            lines={[row.who]}
            font={34}
            fill={colors.soft}
            amount={shown[i]}
          />
        </g>
      ))}
    </Stage>
  );
}
