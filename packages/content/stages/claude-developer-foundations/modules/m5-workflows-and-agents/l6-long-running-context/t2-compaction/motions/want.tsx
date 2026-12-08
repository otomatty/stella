// 文と動きの対応 (場面 → やりたいこと → 問い。長い会話の枠が 1 つ)
// 0 「注文サポートの会話が、長くなりました。」枠に札 (条件 1 つとやり取り 6 つ) が積まれて満杯になる。
// 1 「いちばん上には、最初に決めた条件があります。」青の条件の札を囲む。
// 2 「条件を残したまま、古いやり取りを減らしたいと思います。」条件の札は囲んだまま、古いやり取り 3 つに印の点線。
// 3 「先頭から消すと、この条件まで消えてしまいます。」上の 3 つ (条件を含む) が薄くなり、左に ✕ の札。
// 4 「どうすればよいでしょうか。」枠の横に疑問の印。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Turn } from "./lib/hist";
import { Blk, colors, Mark, Note, progress, QMark, Stage, useBeats, Win } from "./lib/kit";

const X = 1100;
const W = 480;

export default function Want({ beats }: MotionProps) {
  const at = useBeats(beats);
  const fill = (i: number) => progress(at(0), i * 0.12, 0.35);
  const cond = progress(at(1), 0, 0.3);
  const old = progress(at(2), 0, 0.4);
  const cut = progress(at(3), 0, 0.5);
  const q = progress(at(4), 0, 0.4);
  return (
    <Stage>
      <Win x={1080} y={150} w={520} h={760} title="会話の履歴">
        <Blk
          x={X}
          y={175}
          w={W}
          h={90}
          lines={["最初に決めた条件"]}
          fill={colors.blue}
          ink="white"
          amount={fill(0)}
          opacity={1 - cut * 0.7}
          focus={cond * (1 - progress(at(3), 0, 0.3))}
        />
        {[1, 2, 3, 4, 5, 6].map((k) => (
          <Turn
            key={k}
            index={k - 1}
            label={`やり取り ${k}`}
            x={X}
            y={277 + (k - 1) * 96}
            w={W}
            amount={fill(k)}
            opacity={k <= 2 ? 1 - cut * 0.7 : 1}
          />
        ))}
        <rect
          x={X - 8}
          y={269}
          width={W + 16}
          height={200}
          rx={16}
          fill="none"
          stroke={colors.mute}
          strokeWidth={4}
          strokeDasharray="12 8"
          opacity={old * (1 - cut)}
        />
      </Win>
      <Note
        x={140}
        y={400}
        w={760}
        title="先頭から消すと"
        lines={["条件まで消えてしまう"]}
        amount={cut}
        font={34}
      />
      <Mark kind="ng" x={820} y={470} amount={cut} />
      <QMark x={1680} y={230} amount={q} />
    </Stage>
  );
}
