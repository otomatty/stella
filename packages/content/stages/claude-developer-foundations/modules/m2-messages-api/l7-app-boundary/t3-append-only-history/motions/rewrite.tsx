// 文と動きの対応 (左に書き換える履歴、右に足す履歴)
// 0 「最初の発言に書き足すと、すでにある記録が変わります。」左の列の 1 件目の札が書き換わり、ピンクの枠。
// 1 「前半が変わると、同じ入力としてキャッシュを使えません。」左の「前半」の点線枠に ✕。
// 2 「末尾に足せば、前半の記録はそのまま残ります。」右の列に 3 件目の青い札が末尾に付く。
// 3 「キャッシュしてある前半を、使い続けられます。」右の「前半」の点線枠に ○。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { A1, MsgCard, U1, U2 } from "./lib/history";
import { Chip, colors, Mark } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const W = 700;
const LX = 500;
const RX = 1420;
const Y = [400, 520, 640];

function Bracket({ x, amount, ok }: { x: number; amount: number; ok: boolean }) {
  return (
    <Appear x={x} y={460} amount={amount}>
      <rect
        x={-W / 2 - 14}
        y={-84}
        width={W + 28}
        height={248}
        rx={26}
        fill="none"
        stroke={ok ? colors.ok : colors.error}
        strokeWidth={5}
        strokeDasharray="12 9"
      />
      <Mark x={W / 2 + 14} y={-84} ok={ok} size={26} />
    </Appear>
  );
}

export default function Rewrite({ beats }: MotionProps) {
  const at = useBeats(beats);
  const edit = progress(at(0), 0.1, 0.4);
  return (
    <Stage>
      <Chip x={LX} y={250} text="書き換える" color={colors.error} solid />
      <Chip x={RX} y={250} text="足す" color={colors.ok} solid />
      <MsgCard
        msg={U1}
        x={LX}
        y={Y[0]}
        w={W}
        text={edit > 0.5 ? "返品の案内文を作って。受付に寄る、と加えて" : U1.text}
        font={26}
        frame={edit}
      />
      <MsgCard msg={A1} x={LX} y={Y[1]} w={W} font={26} />
      <Bracket x={LX} amount={progress(at(1), 0, 0.4)} ok={false} />
      <MsgCard msg={U1} x={RX} y={Y[0]} w={W} font={26} />
      <MsgCard msg={A1} x={RX} y={Y[1]} w={W} font={26} />
      <MsgCard msg={U2} x={RX} y={Y[2]} w={W} font={26} amount={progress(at(2), 0, 0.4)} />
      <Bracket x={RX} amount={progress(at(3), 0, 0.4)} ok />
    </Stage>
  );
}
