// 文と動きの対応 (場面 → やりたいこと → 問い。スマホの画面 1 つで見せる)
// 0 「注文サポートの画面に、返品の手順が出ています。」スマホが出る。灰色の質問と紫の返事の吹き出し。
// 1 「文は、途中で終わっています。」返事の末尾の切れ目をピンクの枠で囲む。
// 2 「それでも画面には、「完了」と表示されています。」返事の下に緑の「完了」の札。
// 3 「文が切れたときは、途中だと分かる表示にしたいと思います。」「完了」が消え、同じ位置にピンクの「途中まで」。
// 4 「どう書けばよいでしょうか。」「途中まで」の札を囲み、横に疑問の印。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, cutPill, donePill, PhoneScreen, STATUS_AT, StatusPill } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const SHIFT = 490;

export default function ShownAsAnswer({ beats }: MotionProps) {
  const at = useBeats(beats);
  const cut = progress(at(1), 0, 0.4) * (1 - progress(at(2), 0, 0.3));
  const swap = progress(at(3), 0.15, 0.45);
  const ask = progress(at(4), 0, 0.4);
  return (
    <Stage>
      <g transform={`translate(${SHIFT} 0)`}>
        <PhoneScreen amount={progress(at(0), 0, 0.5)} cut={cut}>
          <StatusPill
            {...donePill}
            x={STATUS_AT.x}
            y={STATUS_AT.y}
            amount={progress(at(2), 0, 0.4)}
            opacity={1 - swap}
          />
          <StatusPill
            {...cutPill}
            x={STATUS_AT.x + 8}
            y={STATUS_AT.y}
            amount={swap}
            focus={ask}
          />
          <Appear x={STATUS_AT.x + 180} y={STATUS_AT.y} amount={ask}>
            <circle r={26} fill="white" stroke={colors.accent} strokeWidth={5} />
            <text y={11} textAnchor="middle" fontSize={34} fontWeight={700} fill={colors.accent}>
              ?
            </text>
          </Appear>
        </PhoneScreen>
      </g>
    </Stage>
  );
}
