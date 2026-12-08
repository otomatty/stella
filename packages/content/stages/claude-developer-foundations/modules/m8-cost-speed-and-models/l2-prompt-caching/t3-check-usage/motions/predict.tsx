// 文と動きの対応 (左に 1 回目、右に 2 回目の usage の記録)
// 0 「同じ規則で、2 回続けて送りました。」「1 回目」「3 分後の 2 回目」の見出しと、空の記録の枠が出る。
// 1 「1 回目の usage では、書き込みだけが入っています。」1 回目の値 (0 / 3,000 / 40) が入り、書き込みの行を囲む。
// 2 「3 分後の 2 回目の usage は、どうなるでしょうか。」2 回目の値の枠に疑問の印 (値は伏せたまま)。
// 3 「読み込みが入り、書き込みは 0 になります。」2 回目の値 (3,000 / 0) が出て、読み込みの行を囲む。
// 4 「前半が同じなので、キャッシュから読み込めました。」読み込みの行の囲みが残り、書き込みの 0 を囲む。
// 5 「質問が違うので、input_tokens は別の値です。」input_tokens の行 (40 と 60) を囲む。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { UsageCard } from "./lib/usage";

const LEFT = { x: 110, y: 330, w: 790 };
const RIGHT = { x: 1020, y: 330, w: 790 };

function Heading({ x, text, amount }: { x: number; text: string; amount: number }) {
  return (
    <Appear x={0} y={0} amount={amount}>
      <text x={x} y={290} fontSize={34} fontWeight={600} fill={colors.ink}>
        {text}
      </text>
    </Appear>
  );
}

export default function Predict({ beats }: MotionProps) {
  const at = useBeats(beats, [2.4, 3.6, 3.6, 3.2, 3.2, 3.6]);
  const revealed = progress(at(3), 0, 0.5);
  const second = [revealed > 0 ? "3,000" : null, revealed > 0 ? "0" : null, null] as const;
  const secondRows = [
    progress(at(2), 0.3, 0.4),
    progress(at(2), 0.3, 0.4),
    progress(at(2), 0.3, 0.4),
  ];
  const read2 = progress(at(3), 0.3, 0.3) * (1 - progress(at(4), 0, 0.3));
  const write2 = progress(at(4), 0.3, 0.3) * (1 - progress(at(5), 0, 0.3));
  const input2 = progress(at(5), 0.3, 0.3);
  return (
    <Stage>
      <Heading x={LEFT.x} text="1 回目" amount={progress(at(0), 0.2, 0.4)} />
      <Heading x={RIGHT.x} text="3 分後の 2 回目" amount={progress(at(0), 0.6, 0.4)} />
      <UsageCard
        {...LEFT}
        values={["0", "3,000", "40"]}
        card={progress(at(0), 0.3, 0.5)}
        rows={[0, 1, 2].map(() => progress(at(1), 0.1, 0.4))}
        focus={[0, progress(at(1), 0.8, 0.3) * (1 - progress(at(2), 0, 0.3)), input2]}
      />
      <UsageCard
        {...RIGHT}
        values={[second[0], second[1], revealed > 0 ? "60" : null]}
        card={progress(at(0), 0.7, 0.5)}
        rows={secondRows}
        focus={[read2, write2, input2]}
      />
    </Stage>
  );
}
