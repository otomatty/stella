// 文と動きの対応 (図だけ。ログの 1 行をサポートへ送る)
// 0 「サポートに問い合わせるときは、request ID を添えます。」左にログのエラー行 (紫の札付き)。札が右のサポートの枠へ飛ぶ。
// 1 「サポートは、その ID で、どのリクエストかを特定できます。」サポートの枠に緑の○と「どのリクエストか分かる」の札。
//
// 主な矩形 [x, y, 幅, 高さ]: ログの行 [110,475,800,90]、サポート [1210,370,520,300]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { LogRow } from "./lib/log";
import { Box, colors, Label, Mark, Pill } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Contact({ beats }: MotionProps) {
  const at = useBeats(beats, [3.2, 3.6]);
  const fly = progress(at(0), 0.8, 1.2);
  const p = fly * fly * (3 - 2 * fly);
  return (
    <Stage>
      <LogRow y={475} text="21:06 エラー" error tag={1 - progress(at(0), 0.8, 0.2)} />
      <Box x={1470} y={520} width={520} height={300} amount={progress(at(0), 0, 0.5)}>
        <Label y={-90} text="サポート" size={36} />
        <rect x={-210} y={-50} width={420} height={110} rx={16} fill={colors.gray} />
        <Label y={4} text="問い合わせ" size={32} color={colors.muted} />
      </Box>
      <Pill
        x={760 + p * (1470 - 760)}
        y={520 - Math.sin(Math.PI * p) * 80 + p * 10}
        text="req_018E…"
        font={30}
        fill={colors.violet}
        color="white"
        mono
        amount={Math.min(1, progress(at(0), 0.7, 0.2) * 1)}
        opacity={fly < 1 ? 1 : 0}
      />
      <Pill
        x={1470}
        y={570}
        text="req_018E…"
        font={30}
        fill={colors.violet}
        color="white"
        mono
        amount={progress(at(0), 2.0, 0.3)}
      />
      <Mark x={1790} y={520} kind="ok" amount={progress(at(1), 0.3, 0.4)} size={34} />
      <Pill
        x={1470}
        y={760}
        text="どのリクエストか分かる"
        font={32}
        amount={progress(at(1), 0.5, 0.4)}
      />
    </Stage>
  );
}
