// 文と動きの対応 (左に結果の種類で分けるコード、右に 4 つの種類のカード。コードの枠は [24,330,976,~366])
// 0 「結果には、4 つの種類があります。」コードの 1 行目を明るくする。
// 1 「succeeded は、成功して、応答があります。」2 行目を明るくし、succeeded に緑の下線。緑のカードが出る。
// 2 「errored は、エラーで、応答がありません。」3 行目を明るくし、errored に橙の下線。橙のカードが出る。
// 3 「canceled と expired は、処理される前に止まりました。」4・5 行目を明るくし、橙の下線。橙のカードが 2 枚出る。
// 4 「応答が作られなかった分は、課金されません。」橙の 3 枚に「課金なし」の札が付く。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// カード [1100,300,740,100] など 4 枚 (行の間 130)
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { FAIL, GREEN_OK } from "./lib/colors";
import { Caption, colors, Pill } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "switch (item.result.type) {",
  '  case "succeeded": return save(item);',
  '  case "errored": return fixAndResend(item);',
  '  case "canceled":',
  '  case "expired": return resend(item);',
  "}",
];
const cards = [
  { name: "succeeded", note: "応答がある", color: GREEN_OK },
  { name: "errored", note: "エラーで応答がない", color: FAIL },
  { name: "canceled", note: "処理される前に止まった", color: FAIL },
  { name: "expired", note: "処理される前に止まった", color: FAIL },
];

export default function Types({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [2.4, 3.0, 3.2, 4.2, 3.4]);
  const shown = [
    progress(at(1), 0.2, 0.4),
    progress(at(2), 0.2, 0.4),
    progress(at(3), 0.2, 0.4),
    progress(at(3), 0.8, 0.4),
  ];
  const free = progress(at(4), 0, 0.4);
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={380}
        width={976}
        fontSize={30}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [3, 4] },
          { at: beats[4].start, lines: [1, 2, 3, 4] },
        ]}
        underlines={[
          { line: 1, text: "succeeded", color: GREEN_OK, from: beats[1].start },
          { line: 2, text: "errored", color: FAIL, from: beats[2].start },
          { line: 3, text: "canceled", color: FAIL, from: beats[3].start },
          { line: 4, text: "expired", color: FAIL, from: beats[3].start },
        ]}
      />
      {cards.map((card, i) => (
        <Appear key={card.name} x={1460} y={330 + i * 150} amount={shown[i]}>
          <rect x={-380} y={-62} width={760} height={124} rx={16} fill={colors.gray} />
          <rect x={-380} y={-62} width={14} height={124} rx={7} fill={card.color} />
          <Caption x={-340} y={-6} size={34} mono anchor="start" color={card.color}>
            {card.name}
          </Caption>
          <Caption x={-340} y={38} size={28} anchor="start" weight={500}>
            {card.note}
          </Caption>
          {i > 0 ? (
            <g opacity={free}>
              <Pill x={270} y={0} text="課金なし" font={28} fill={FAIL} color="white" />
            </g>
          ) : null}
        </Appear>
      ))}
    </Stage>
  );
}
