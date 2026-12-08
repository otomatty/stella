// 文と動きの対応 (左に利用者と画面、右に評価のセットの 20 マス)
// 0 「注文サポートの評価を、20 件で実行しました。」20 マスと見出しが灰色で出る。
// 1 「17 件が合格で、S04・S09・S16 が落ちました。」17 マスが緑、3 マスが赤になり、「合格 17 / 20」が出る。
// 2 「S04 は返品の問い合わせで、期限を答えていません。」利用者と画面が出て、問い合わせと返事の吹き出し。S04 をピンクの枠で囲む。
// 3 「S04 も、期限を答えるようにしたいと思います。」画面に期限つきの返事の点線の枠が出る。
// 4 「どこを直せばよいでしょうか。」ピンクの「?」が出る。
import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import customer from "../assets/art/customer.png";
import { colors, Grid, gridSize } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const S = 0.9;
const IMG = { x: 300 - 511.5 * S, y: 960 - 1023 * S };
// 指に掛からない、画面の上の部分 (元画像の y=540〜700) だけを使う。
const PHONE = { x: IMG.x + 398 * S, y: IMG.y + 540 * S, w: 227 * S, h: 160 * S };
const GRID = { x: 880, y: 250 };

function Bubble({
  y,
  h,
  lines,
  fill,
  ink,
  amount,
}: {
  y: number;
  h: number;
  lines: readonly string[];
  fill: string;
  ink: string;
  amount: number;
}) {
  const x = PHONE.x + 10;
  const w = PHONE.w - 20;
  return (
    <Appear x={x + w / 2} y={y + h / 2} amount={amount}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill={fill} />
      {lines.map((line, row) => (
        <text
          key={line}
          y={8 + (row - (lines.length - 1) / 2) * 30}
          textAnchor="middle"
          fontSize={21}
          fontWeight={600}
          fill={ink}
        >
          {line}
        </text>
      ))}
    </Appear>
  );
}

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats);
  const person = progress(at(2), 0, 0.5);
  const wish = progress(at(3), 0.1, 0.45);
  return (
    <Stage>
      <Appear amount={person}>
        <foreignObject x={IMG.x} y={IMG.y} width={1024 * S} height={1024 * S}>
          <Img
            src={customer}
            alt=""
            style={{ display: "block", width: 1024 * S, height: 1024 * S }}
          />
        </foreignObject>
      </Appear>
      <text
        x={GRID.x + gridSize.w / 2}
        y={GRID.y - 36}
        textAnchor="middle"
        fontSize={36}
        fill={colors.ink}
      >
        注文サポートの評価のセット
      </text>
      <Grid
        x={GRID.x}
        y={GRID.y}
        amount={progress(at(0), 0, 0.5)}
        judged={progress(at(1), 0, 0.4)}
        ring={[3]}
        ringAmount={progress(at(2), 0.3, 0.4)}
      />
      <Appear
        x={GRID.x + gridSize.w / 2}
        y={GRID.y + gridSize.h + 80}
        amount={progress(at(1), 0.3, 0.4)}
      >
        <text textAnchor="middle" fontSize={44} fontWeight={700} fill={colors.ink}>
          合格 17 / 20
        </text>
      </Appear>
      <Appear x={0} y={0} amount={person}>
        <Bubble
          y={PHONE.y + 6}
          h={42}
          lines={["返品はいつまで？"]}
          fill={colors.gray}
          ink={colors.ink}
          amount={progress(at(2), 0.15, 0.4)}
        />
        <Bubble
          y={PHONE.y + 58}
          h={42}
          lines={["返品できます。"]}
          fill={colors.answer}
          ink="white"
          amount={progress(at(2), 0.6, 0.4)}
        />
      </Appear>
      <Appear x={PHONE.x + PHONE.w / 2} y={PHONE.y + 130} amount={wish}>
        <rect
          x={-(PHONE.w - 20) / 2}
          y={-21}
          width={PHONE.w - 20}
          height={42}
          rx={14}
          fill="none"
          stroke={colors.accent}
          strokeWidth={4}
          strokeDasharray="10 8"
        />
        <text y={8} textAnchor="middle" fontSize={21} fontWeight={600} fill={colors.accent}>
          期限つき
        </text>
      </Appear>
      <Appear x={750} y={380} amount={progress(at(4), 0, 0.4)}>
        <text y={60} textAnchor="middle" fontSize={190} fontWeight={700} fill={colors.accent}>
          ?
        </text>
      </Appear>
    </Stage>
  );
}
