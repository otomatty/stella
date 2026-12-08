// 文と動きの対応 (三つの柱を、注文サポートで)
// 0 「Claude API は、アプリから Claude を呼び出す窓口です。」左の列の題と、アプリ → Claude の矢印。
// 1 「注文サポートなら、お客様の問い合わせを Claude に送ります。」問い合わせの札が Claude へ届く。
// 2 「ツール使用は、Claude とアプリの処理をつなぎます。」中央の列の題と、Claude → 処理の矢印。
// 3 「注文サポートなら、注文の状況を調べる処理を呼び出せます。」処理の箱に「注文を調べる」。
// 4 「エージェントは、手順を考えながら作業を進める仕組みです。」右の列の題と、縦の 3 つの箱。
// 5 「注文サポートなら、調べて答えるまでを任せられます。」3 つの箱が順にともる。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Card, Chip, colors, Txt } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const COL = [340, 960, 1580];

function Claude({ x, y, amount }: { x: number; y: number; amount: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <circle r={78} fill={colors.violet} />
      <Txt y={12} size={34} color="white">
        Claude
      </Txt>
    </Appear>
  );
}

export default function Three({ beats }: MotionProps) {
  const at = useBeats(beats, [3.6, 4.0, 3.4, 4.4, 4.0, 3.8]);
  const step = (i: number) => progress(at(5), 0.3 + i * 1.0, 0.4);
  return (
    <Stage>
      <Chip
        x={COL[0]}
        y={170}
        text="Claude API"
        font={38}
        color={colors.blue}
        solid
        amount={progress(at(0), 0, 0.4)}
      />
      <Chip
        x={COL[1]}
        y={170}
        text="ツール使用"
        font={38}
        color={colors.blue}
        solid
        amount={progress(at(2), 0, 0.4)}
      />
      <Chip
        x={COL[2]}
        y={170}
        text="エージェント"
        font={38}
        color={colors.blue}
        solid
        amount={progress(at(4), 0, 0.4)}
      />

      <Card
        x={COL[0]}
        y={430}
        w={300}
        h={140}
        amount={progress(at(0), 0.2, 0.4)}
        color={colors.blue}
      >
        <Txt y={14} size={42}>
          注文サポート
        </Txt>
      </Card>
      <Claude x={COL[0]} y={760} amount={progress(at(0), 0.5, 0.4)} />
      <Arrow
        from={{ x: COL[0], y: 510 }}
        to={{ x: COL[0], y: 670 }}
        color={colors.violet}
        draw={progress(at(0), 0.8, 0.5)}
      />
      <Chip
        x={COL[0] + 150}
        y={590}
        text="問い合わせ"
        color={colors.blue}
        font={32}
        amount={progress(at(1), 0.2, 0.4)}
      />

      <Claude x={COL[1]} y={430} amount={progress(at(2), 0.2, 0.4)} />
      <Card
        x={COL[1]}
        y={760}
        w={340}
        h={140}
        amount={progress(at(2), 0.5, 0.4)}
        color={colors.blue}
      >
        <Txt y={14} size={42}>
          アプリの処理
        </Txt>
      </Card>
      <Arrow
        from={{ x: COL[1], y: 520 }}
        to={{ x: COL[1], y: 680 }}
        color={colors.violet}
        draw={progress(at(2), 0.8, 0.5)}
      />
      <Chip
        x={COL[1] + 180}
        y={600}
        text="注文を調べる"
        color={colors.accent}
        font={32}
        amount={progress(at(3), 0.2, 0.4)}
      />

      {["手順を考える", "注文を調べる", "答える"].map((label, i) => (
        <g key={label}>
          <Card
            x={COL[2]}
            y={380 + i * 190}
            w={340}
            h={110}
            amount={progress(at(4), 0.3 + i * 0.3, 0.4)}
            color={step(i) > 0.5 ? colors.accent : colors.gray}
          >
            <Txt y={14} size={40}>
              {label}
            </Txt>
          </Card>
          {i < 2 ? (
            <Arrow
              from={{ x: COL[2], y: 440 + i * 190 }}
              to={{ x: COL[2], y: 520 + i * 190 }}
              color={colors.ink}
              draw={progress(at(4), 0.5 + i * 0.3, 0.4)}
              width={5}
            />
          ) : null}
        </g>
      ))}
    </Stage>
  );
}
