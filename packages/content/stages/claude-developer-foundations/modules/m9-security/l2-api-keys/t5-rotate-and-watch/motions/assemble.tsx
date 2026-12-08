// 文と動きの対応 (左にコード、右に入れ替えの輪。コードの枠は [24,330,976,332]、1 行 39px)
// 0 「まず、新しいキーを作ります。」輪の上に「新しいキーを作る」(琥珀) が出る。
// 1 「次に、サーバーが使うキーを、新しいキーに替えます。」右下に「サーバーを切り替える」(青) が出て、矢印でつながる。
// 2 「最後に、古いキーを無効にします。」左下に「古いキーを無効にする」(灰) が出て、矢印でつながる。古いキーを無効にする文からコード (status の行) を出して明るくする。それより前の文ではコードを出さない。
// 3 「この手順を、決まった周期で繰り返します。」輪の中心に「例: 90 日ごと」が出て、最後の矢印が上へ戻る。
// 4 「Admin キーは、作るときに期限を付けて、入れ替えを強制できます。」下に「Admin キーは作るときに期限を付ける」の札が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 札 中心 [1480,230]・[1730,620]・[1230,620]、中央の札 中心 [1480,470]、下の札 中心 [1480,850]
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Arr, colors, progress, Stage, useBeats, useSeconds } from "./lib/kit";

const code = [
  "api_key = client.organization.api_keys.update(",
  '    "apikey_01Rj2N8SVvo6BePZj99NhmiT",',
  '    status="inactive",',
  ")",
  'print(f"status: {api_key.status}")',
];
const nodes = [
  { x: 1480, y: 230, text: "新しいキーを作る", color: colors.amber },
  { x: 1710, y: 620, text: "サーバーを切り替える", color: colors.blue },
  { x: 1250, y: 620, text: "古いキーを無効にする", color: colors.muted },
];

function Node({
  x,
  y,
  text,
  color,
  amount,
}: {
  x: number;
  y: number;
  text: string;
  color: string;
  amount: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect
        x={-165}
        y={-45}
        width={330}
        height={90}
        rx={20}
        fill="#fff"
        stroke={color}
        strokeWidth={5}
      />
      <text y={12} textAnchor="middle" fontSize={28} fontWeight={700} fill={color}>
        {text}
      </text>
    </Appear>
  );
}

export default function Assemble({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [2.2, 3.2, 2.6, 3.0, 4.0]);
  return (
    <Stage>
      <g opacity={progress(at(2), 0, 0.4)}>
        <CodePane
          lines={code}
          x={24}
          y={350}
          width={976}
          fontSize={30}
          time={time}
          lit={[{ at: beats[2].start, lines: [0, 1, 2, 3, 4] }]}
        />
      </g>
      <Node {...nodes[0]} amount={progress(at(0), 0.2, 0.5)} />
      <Node {...nodes[1]} amount={progress(at(1), 0.4, 0.5)} />
      <Node {...nodes[2]} amount={progress(at(2), 0.4, 0.5)} />
      <Arr
        x1={1590}
        y1={275}
        x2={1690}
        y2={575}
        color={colors.muted}
        amount={progress(at(1), 0, 0.5)}
      />
      <Arr
        x1={1510}
        y1={620}
        x2={1450}
        y2={620}
        color={colors.muted}
        amount={progress(at(2), 0, 0.5)}
      />
      <Arr
        x1={1200}
        y1={575}
        x2={1370}
        y2={275}
        color={colors.accent}
        amount={progress(at(3), 0, 0.6)}
      />
      <Appear x={1480} y={470} amount={progress(at(3), 0.4, 0.4)}>
        <text textAnchor="middle" fontSize={34} fontWeight={700} fill={colors.accent}>
          例: 90 日ごと
        </text>
      </Appear>
      <Appear x={1480} y={850} amount={progress(at(4), 0.2, 0.5)}>
        <rect
          x={-340}
          y={-45}
          width={680}
          height={90}
          rx={20}
          fill="#fff"
          stroke={colors.amber}
          strokeWidth={5}
        />
        <text y={12} textAnchor="middle" fontSize={30} fontWeight={700} fill={colors.amber}>
          Admin キーは作るときに期限を付ける
        </text>
      </Appear>
    </Stage>
  );
}
