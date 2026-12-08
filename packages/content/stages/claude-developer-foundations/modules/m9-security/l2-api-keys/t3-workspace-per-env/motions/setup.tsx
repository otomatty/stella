// 文と動きの対応 (左にコード、右に図。コードの枠は [24,420,976,174]、1 行 39px)
// 0 「組織の管理者が、環境ごとにワークスペースを作ります。」1〜3 行目を明るくする。本番の箱 (琥珀) が出る。
// 1 「開発と検証のワークスペースも、同じように用意します。」開発と検証の箱が出る。
// 2 「それぞれのワークスペースで、その環境のキーを作ります。」3 つの箱の中に、色を合わせたキーの札が出る。
// 3 「各サーバーには、その環境のキーだけを配ります。」左にサーバーの札 3 つと、箱へ向かう矢印。
// 4 「開発の上限は、低く設定します。」箱の下段に上限の棒。開発の棒が短い。
// 5 「組織全体の上限は、どの環境にも効きます。」3 つの箱を破線の枠で囲み、「組織全体の上限」の札。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 箱 [1480,170,420,200]・[1480,420,420,200]・[1480,670,420,200]、サーバーの札 中心 x=1180、破線の枠 [1410,140,480,780]
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { workspaces } from "./lib/data";
import {
  Appear,
  Arr,
  Box,
  Chip,
  colors,
  KeyTag,
  progress,
  Stage,
  useBeats,
  useSeconds,
} from "./lib/kit";

const code = ["workspace = client.organization.workspaces.create(", '    name="Production",', ")"];
const BOX_X = 1650;
const BOX_Y = [270, 520, 770];
const LIMIT = [90, 180, 300];

export default function Setup({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [2.8, 2.8, 3.0, 2.6, 2.2, 2.6]);
  const order = [2, 0, 1];
  const boxAmount = (i: number) =>
    i === 2 ? progress(at(0), 0.6, 0.5) : progress(at(1), 0.2 + (i === 0 ? 0 : 0.3), 0.5);
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={420}
        width={976}
        fontSize={28}
        time={time}
        lit={[{ at: beats[0].start, lines: [0, 1, 2] }]}
      />
      {order.map((i) => {
        const ws = workspaces[i];
        return (
          <g key={ws.name}>
            <Box
              x={BOX_X}
              y={BOX_Y[i]}
              w={420}
              h={200}
              title={ws.name}
              color={ws.color}
              amount={boxAmount(i)}
            >
              <KeyTag
                x={0}
                y={-6}
                color={ws.color}
                font={22}
                amount={progress(at(2), i * 0.3, 0.4)}
              />
              <Appear amount={progress(at(4), 0, 0.4)}>
                <rect x={-150} y={48} width={300} height={24} rx={8} fill={colors.gray} />
                <rect x={-150} y={48} width={LIMIT[i]} height={24} rx={8} fill={ws.color} />
              </Appear>
            </Box>
            <Chip
              x={1180}
              y={BOX_Y[i]}
              text={`${ws.name}のサーバー`}
              color={ws.color}
              solid
              font={26}
              amount={progress(at(3), i * 0.3, 0.4)}
            />
            <Arr
              x1={1180 + 140}
              y1={BOX_Y[i]}
              x2={BOX_X - 214}
              y2={BOX_Y[i]}
              color={ws.color}
              amount={progress(at(3), 0.3 + i * 0.3, 0.5)}
            />
          </g>
        );
      })}
      <Appear amount={progress(at(5), 0, 0.4)}>
        <rect
          x={1410}
          y={150}
          width={480}
          height={780}
          rx={26}
          fill="none"
          stroke={colors.muted}
          strokeWidth={4}
          strokeDasharray="16 12"
        />
      </Appear>
      <Chip
        x={1650}
        y={100}
        text="組織全体の上限"
        color={colors.muted}
        font={24}
        amount={progress(at(5), 0.2, 0.4)}
      />
    </Stage>
  );
}
