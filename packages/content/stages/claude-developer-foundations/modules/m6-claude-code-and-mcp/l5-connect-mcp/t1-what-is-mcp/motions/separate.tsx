// 文と動きの対応 (アプリ 2 つ × 仕組み 2 つ。共通の約束はまだ無い)
// 0 「もし共通の約束がなければ、アプリごとに専用の接続を作ります。」4 つの札と、チャット→注文の「専用」の線。
// 1 「チャットのアプリは、配送の仕組みにも、専用の接続が要ります。」チャット→配送の線。
// 2 「開発の補助のアプリも、仕組みごとに、専用の接続を作り直します。」開発の補助→注文・配送の 2 本。
// 3 「アプリや仕組みが増えるたびに、作る接続も増えます。」4 つの「専用」の札をピンクの枠で囲む。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Box, Chip, colors } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

const chat = { x: 400, y: 330 };
const dev = { x: 400, y: 740 };
const order = { x: 1520, y: 330 };
const ship = { x: 1520, y: 740 };
const SIDE = 230;

function Link({
  a,
  b,
  draw,
  frame,
  tag,
}: {
  a: { x: number; y: number };
  b: { x: number; y: number };
  draw: number;
  frame: number;
  tag: { x: number; y: number };
}) {
  return (
    <g>
      <Arrow
        from={{ x: a.x + SIDE, y: a.y }}
        to={{ x: b.x - SIDE, y: b.y }}
        color={colors.ink}
        draw={draw}
        width={5}
      />
      <Chip
        x={tag.x}
        y={tag.y}
        text="専用"
        color={colors.gray}
        font={26}
        amount={draw}
        frame={frame}
      />
    </g>
  );
}

export default function Separate({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.0, 3.6, 3.0]);
  const frame = progress(at(3), 0, 0.4);
  return (
    <Stage>
      <Box
        x={chat.x}
        y={chat.y}
        w={400}
        h={140}
        color={colors.app}
        title="チャットのアプリ"
        amount={progress(at(0), 0, 0.5)}
      />
      <Box
        x={dev.x}
        y={dev.y}
        w={400}
        h={140}
        color={colors.app}
        title="開発の補助のアプリ"
        amount={progress(at(0), 0.1, 0.5)}
        font={30}
      />
      <Box
        x={order.x}
        y={order.y}
        w={400}
        h={140}
        color={colors.ink}
        title="注文の仕組み"
        amount={progress(at(0), 0.2, 0.5)}
      />
      <Box
        x={ship.x}
        y={ship.y}
        w={400}
        h={140}
        color={colors.ink}
        title="配送の仕組み"
        amount={progress(at(0), 0.3, 0.5)}
      />
      <Link
        a={chat}
        b={order}
        draw={progress(at(0), 1.0, 0.7)}
        frame={frame}
        tag={{ x: 840, y: 330 }}
      />
      <Link
        a={chat}
        b={ship}
        draw={progress(at(1), 0.2, 0.8)}
        frame={frame}
        tag={{ x: 840, y: 440 }}
      />
      <Link
        a={dev}
        b={order}
        draw={progress(at(2), 0.2, 0.8)}
        frame={frame}
        tag={{ x: 840, y: 630 }}
      />
      <Link
        a={dev}
        b={ship}
        draw={progress(at(2), 1.4, 0.8)}
        frame={frame}
        tag={{ x: 840, y: 740 }}
      />
    </Stage>
  );
}
