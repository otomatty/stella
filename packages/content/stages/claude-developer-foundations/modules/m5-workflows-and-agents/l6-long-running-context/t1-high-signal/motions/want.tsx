// 文と動きの対応 (場面 → やりたいこと → 問い。左に問い合わせと手元の資料、右に空の枠)
// 0 「注文サポートに、返品の問い合わせが来ました。」問い合わせの札と、題だけの空の枠が出る。
// 1 「手元には、規則集と過去の問い合わせの記録があります。」資料の札 (4 つの章と記録) が出る。
// 2 「この問い合わせに効くのは、返品の章だけです。」返品の章を青にして囲む。ほかは薄くする。
// 3 「そこで、効く情報だけを枠に入れたいと思います。」青の札だけが枠に飛ぶ。
// 4 「どうすればよいでしょうか。」枠の横に疑問の印。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Blk, colors, flight, Note, progress, QMark, Stage, useBeats, Win } from "./lib/kit";
import { IN_W, IN_X, WIN } from "./lib/ctx";

const SHELF = [
  { id: "ship", label: "配送の章", x: 60, y: 480 },
  { id: "ret", label: "返品の章", x: 480, y: 480 },
  { id: "warr", label: "保証の章", x: 60, y: 580 },
  { id: "pay", label: "支払いの章", x: 480, y: 580 },
] as const;

export default function Want({ beats }: MotionProps) {
  const at = useBeats(beats);
  const ask = progress(at(0), 0.1, 0.5);
  const shelf = progress(at(1), 0, 0.5);
  const pick = progress(at(2), 0, 0.4);
  const move = progress(at(3), 0.1, 0.9);
  const q = progress(at(4), 0, 0.4);
  const from = { x: 480, y: 480 };
  const to = { x: IN_X, y: 175 };
  const arc = flight(from, to, move, 90);
  return (
    <Stage>
      <Note
        x={60}
        y={150}
        w={820}
        title="お客様の問い合わせ"
        lines={["開封した本も、返品できますか。"]}
        amount={ask}
      />
      <g opacity={shelf}>
        <text x={60} y={455} fontSize={30} fontWeight={600} fill={colors.ink}>
          手元の資料
        </text>
      </g>
      {SHELF.map((item) => {
        const isRet = item.id === "ret";
        const x = isRet && move > 0 ? arc.x : item.x;
        const y = isRet && move > 0 ? arc.y : item.y;
        return (
          <Blk
            key={item.id}
            x={x}
            y={y}
            w={isRet && move > 0 ? IN_W * (0.55 + 0.45 * move) : 400}
            h={isRet && move > 0 ? 84 - 8 * move : 84}
            lines={[item.label]}
            fill={isRet && pick > 0 ? colors.blue : colors.gray}
            ink={isRet && pick > 0 ? "white" : colors.ink}
            amount={shelf}
            opacity={isRet ? (move >= 1 ? 0 : 1) : 1 - pick * 0.6}
            focus={isRet ? pick * (1 - move) : 0}
          />
        );
      })}
      <Blk
        x={60}
        y={680}
        w={820}
        h={84}
        lines={["過去の問い合わせの記録"]}
        amount={shelf}
        opacity={1 - pick * 0.6}
      />
      <Win x={WIN.x} y={WIN.y} w={WIN.w} h={WIN.h} title="コンテキスト" amount={ask}>
        <Blk
          x={IN_X}
          y={175}
          w={IN_W}
          h={76}
          lines={["返品の章"]}
          fill={colors.blue}
          ink="white"
          amount={progress(at(3), 0.9, 0.4)}
        />
      </Win>
      <Arrow
        from={{ x: 900, y: 520 }}
        to={{ x: 1060, y: 520 }}
        amount={progress(at(3), 0, 0.3)}
        color={colors.mute}
        dashed
      />
      <QMark x={WIN.x + WIN.w + 70} y={WIN.y + 80} amount={q} />
    </Stage>
  );
}
