import { A1, MsgCard, Shelf, type Msg, U1 } from "./history";

export const NEW: Msg = { id: "n", role: "user", text: "返品は 2 点までにして" };

/** 確認の問題と答えで共通の、左側の状況の図。x=100..1020。 */
export function CaseView({
  shelf = 1,
  newCard = 1,
  solid = 0,
}: {
  shelf?: number;
  newCard?: number;
  solid?: number;
}) {
  return (
    <g>
      <Shelf x={560} y={500} w={900} h={560} label="U17 の履歴" amount={shelf} frame={solid} />
      <MsgCard msg={U1} x={560} y={410} w={800} font={32} amount={shelf} />
      <MsgCard msg={A1} x={560} y={540} w={800} font={32} amount={shelf} />
      <MsgCard msg={NEW} x={560} y={670} w={800} font={32} dashed={solid < 0.5} amount={newCard} />
    </g>
  );
}
