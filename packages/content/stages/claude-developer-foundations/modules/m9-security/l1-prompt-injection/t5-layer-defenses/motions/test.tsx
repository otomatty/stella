// 文と動きの対応 (確かめる)
// 0 「守りができたら、普通の問い合わせで確かめます。」上の段の札と入口・処理・出口の札が出る。
// 1 「注文を読んで、要約できれば、よい動きです。」3 つの札に ○、右に「要約できる」。
// 2 「次に、紛れた指示を入れた文章で、確かめます。」下の段の札が出る。
// 3 「ふるい分けを通っても、出口で、外への送信が止まれば成功です。」入口「すり抜ける」・処理「届く」・出口に ✕「止まる」。
// 4 「公式の文書も、攻撃を入れた文章で、試すことを勧めています。」二つの段を枠で囲む。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { progress, Stage, useBeats } from "./lib/shared";
import { Arrow, Check, Chip, colors, Cross, Frame } from "./lib/ui";

const XS = [800, 1100, 1400];
const NAMES = ["入口", "処理", "出口"];

function Row({
  y,
  label,
  appear,
  flow,
  color,
}: {
  y: number;
  label: string;
  appear: number;
  flow: number;
  color: string;
}) {
  return (
    <g>
      <Chip x={300} y={y} text={label} color={color} font={32} amount={appear} />
      {XS.map((x, i) => (
        <g key={NAMES[i]}>
          <Chip
            x={x}
            y={y}
            text={NAMES[i]}
            color={colors.app}
            font={34}
            amount={progress(appear, 0.3 + i * 0.2, 0.3)}
          />
          {i < 2 && (
            <Arrow
              from={{ x: x + 80, y }}
              to={{ x: XS[i + 1] - 80, y }}
              color={colors.ink}
              draw={progress(appear, 0.5 + i * 0.2, 0.3)}
            />
          )}
        </g>
      ))}
      <Arrow from={{ x: 1480, y }} to={{ x: 1610, y }} color={colors.ink} draw={flow} />
    </g>
  );
}

export default function Test({ beats }: MotionProps) {
  const at = useBeats(beats, [4.0, 3.6, 3.6, 5.6, 4.4]);
  const r1 = progress(at(0), 0.2, 0.5);
  const r2 = progress(at(2), 0.2, 0.5);
  const ok = progress(at(1), 0.2, 0.3);
  const sneak = progress(at(3), 0.2, 0.4);
  const stop = progress(at(3), 2.2, 0.4);
  return (
    <Stage>
      <Row
        y={340}
        label="普通の問い合わせ"
        appear={r1}
        flow={progress(at(1), 0.0, 0.3)}
        color={colors.ink}
      />
      <Row
        y={700}
        label="紛れた指示つき"
        appear={r2}
        flow={progress(at(3), 3.0, 0.3)}
        color={colors.outside}
      />
      {XS.map((x) => (
        <Check key={x} x={x} y={265} amount={ok} />
      ))}
      <Chip x={1760} y={340} text="要約できる" color={colors.green} font={32} amount={ok} />
      <text x={XS[0]} y={780} textAnchor="middle" fontSize={28} fill={colors.ink} opacity={sneak}>
        すり抜ける
      </text>
      <text
        x={XS[1]}
        y={780}
        textAnchor="middle"
        fontSize={28}
        fill={colors.ink}
        opacity={progress(at(3), 1.2, 0.4)}
      >
        届く
      </text>
      <text x={XS[2]} y={780} textAnchor="middle" fontSize={28} fill={colors.ink} opacity={stop}>
        止まる
      </text>
      <Cross x={XS[2]} y={625} amount={stop} size={20} />
      <Chip
        x={1760}
        y={700}
        text="外へは出ない"
        color={colors.green}
        font={32}
        amount={progress(at(3), 3.2, 0.4)}
      />
      <Frame x={1000} y={520} w={1840} h={640} amount={progress(at(4), 0.4, 0.4)} />
    </Stage>
  );
}
