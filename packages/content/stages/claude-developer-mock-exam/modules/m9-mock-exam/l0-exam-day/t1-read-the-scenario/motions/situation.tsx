// 文と動きの対応 (場面 → やりたいこと → 問い。1 つのイラスト)
// 0 「本番の問題は、実際の仕事を映すように作られています。」お客さんとロボットが出る。
// 1 「たとえば、注文サポートの画面で、お客さんが返事を待っています。」スマホの画面に待ちの点。
// 2 「返事が出始めるまで、お客さんを待たせたくありません。」間に、出てほしい返事の点線の吹き出し。
// 3 「選択肢は 3 つあり、どれも動きそうです。」A・B・C の丸が縦に並ぶ。
// 4 「どうすれば、1 つに決められるでしょうか。」上に疑問の印。
//
// 主な矩形 [x, y, 幅, 高さ]: お客さんのスマホ画面 [302,458,236,441]、吹き出し [810,405,300,130]、丸 x=960。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { Art, colors, customer, robot } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const SCALE = 1.04;
const CX = 420;
const CUSTOMER_X = CX - ((164 + 859) / 2) * SCALE;
const CUSTOMER_Y = 960 - 1023 * SCALE;
const SCREEN_X = CUSTOMER_X + 398 * SCALE;
const SCREEN_Y = CUSTOMER_Y + 540 * SCALE;
const SCREEN_W = (625 - 398) * SCALE;
const SCREEN_CX = SCREEN_X + SCREEN_W / 2;

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [1.2, 1.4, 1.6, 1.8, 1.2]);
  return (
    <Stage>
      <Art
        src={customer}
        x={CUSTOMER_X}
        y={CUSTOMER_Y}
        size={1024 * SCALE}
        amount={progress(at(0), 0, 0.5)}
      />
      <Art src={robot} x={990} y={200} size={819} amount={progress(at(0), 0.3, 0.5)} />
      <text
        x={SCREEN_CX}
        y={SCREEN_Y + 32}
        textAnchor="middle"
        fontSize={20}
        fontWeight={600}
        fill={colors.ink}
        opacity={progress(at(0), 0.3, 0.5)}
      >
        注文サポート
      </text>
      <Appear x={SCREEN_CX} y={SCREEN_Y + 150} amount={progress(at(1), 0, 0.5)}>
        <rect x={-90} y={-30} width={180} height={60} rx={16} fill={colors.gray} />
        {[-36, 0, 36].map((dx) => (
          <circle key={dx} cx={dx} cy={0} r={8} fill={colors.cond} />
        ))}
      </Appear>
      <Appear x={960} y={470} amount={progress(at(2), 0, 0.5)}>
        <rect
          x={-150}
          y={-65}
          width={300}
          height={130}
          rx={24}
          fill={colors.option}
          fillOpacity={0.15}
          stroke={colors.option}
          strokeWidth={4}
          strokeDasharray="12 10"
        />
        <rect x={-100} y={-24} width={200} height={10} rx={5} fill={colors.option} opacity={0.5} />
        <rect x={-100} y={4} width={140} height={10} rx={5} fill={colors.option} opacity={0.5} />
      </Appear>
      {["A", "B", "C"].map((id, i) => (
        <Appear key={id} x={960} y={640 + i * 100} amount={progress(at(3), i * 0.35, 0.4)}>
          <circle r={36} fill={colors.option} />
          <text y={13} textAnchor="middle" fontSize={36} fontWeight={600} fill="white">
            {id}
          </text>
        </Appear>
      ))}
      <Appear x={960} y={290} amount={progress(at(4), 0, 0.5)}>
        <text textAnchor="middle" fontSize={120} fontWeight={700} fill={colors.option}>
          ？
        </text>
      </Appear>
    </Stage>
  );
}
