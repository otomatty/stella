// 文と動きの対応 (場面 → やりたいこと → 問い。1 つの絵で見せる)
// 0 「注文サポートには、注文の記録と、返品の規則と、連絡文のひな形があります。」左に 3 枚の札が順に出る。
// 1 「注文の記録は、Claude に調べさせたいと思います。」1 枚目をピンクの枠で囲み、Claude へ矢印。
// 2 「返品の規則は、アプリの画面に出したいと思います。」2 枚目を囲み、アプリの画面へ矢印 (前の枠は消す)。
// 3 「連絡文のひな形は、担当者が選んで使いたいと思います。」3 枚目を囲み、担当者へ矢印。
// 4 「この 3 つを、サーバーからどう出せばよいでしょうか。」3 本の矢印の真ん中に疑問の印。枠は外す。
//
// 主な矩形 [x, y, 幅, 高さ]: 札 [130,250,560,160]〜[130,710,560,160]、使う側は x=1320 中心。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { ITEM_W, ITEM_X, ItemCard, QuestionMark, ROWS, USER_X, UserNode } from "./lib/want-parts";
import { Arrow, colors, progress, Stage, useBeats } from "./lib/kit";

const START = { x: ITEM_X + ITEM_W + 20, y: 0 };
const END_X = USER_X - 130 - 120;

export default function Want({ beats }: MotionProps) {
  const at = useBeats(beats);
  const focus = (index: number) =>
    progress(at(index), 0, 0.3) * (1 - progress(at(index + 1), 0, 0.3));
  return (
    <Stage>
      <ItemCard
        y={ROWS[0]}
        kind="table"
        label="注文の記録"
        amount={progress(at(0), 0, 0.4)}
        focus={focus(1)}
      />
      <ItemCard
        y={ROWS[1]}
        kind="booklet"
        label="返品の規則"
        amount={progress(at(0), 0.5, 0.4)}
        focus={focus(2)}
      />
      <ItemCard
        y={ROWS[2]}
        kind="letter"
        label="連絡文のひな形"
        amount={progress(at(0), 1, 0.4)}
        focus={focus(3)}
      />
      <UserNode y={ROWS[0]} kind="claude" label="Claude" amount={progress(at(1), 0, 0.4)} />
      <UserNode y={ROWS[1]} kind="app" label="アプリの画面" amount={progress(at(2), 0, 0.4)} />
      <UserNode y={ROWS[2]} kind="person" label="担当者" amount={progress(at(3), 0, 0.4)} />
      {[1, 2, 3].map((n) => (
        <Arrow
          key={n}
          from={{ x: START.x, y: ROWS[n - 1] }}
          to={{ x: END_X, y: ROWS[n - 1] }}
          color={colors.muted}
          amount={progress(at(n), 0.2, 0.5)}
        />
      ))}
      {[0, 1, 2].map((n) => (
        <QuestionMark
          key={n}
          x={(START.x + END_X) / 2}
          y={ROWS[n]}
          amount={progress(at(4), 0.1 * n, 0.4)}
        />
      ))}
    </Stage>
  );
}
