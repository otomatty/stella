import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import { Card, colors, Focus, IdChip, Label, OLD_ID } from "./parts";
import { Appear } from "./shared";

const choices = [
  { id: "A", lines: ["画面の設定だけを新しい ID に替え、", "夜間のまとめ処理は廃止後に直す"] },
  { id: "B", lines: ["廃止後に 404 が返ったら、", "移行先へ切り替える"] },
  {
    id: "C",
    lines: ["使っている場所を洗い出し、移行先を", "評価してから、廃止の日までに全部移す"],
  },
];
const CENTER_X = 1380;
const ROW_Y = [250, 520, 790];

/** 問い合わせの設定の札。x=60..820。 */
export function Scenario({ amount }: { amount: number }) {
  return (
    <Card x={60} y={170} w={760} h={560} amount={amount}>
      <Label x={100} y={236} size={28} fill={colors.mute}>
        設定のモデル
      </Label>
      <Label x={100} y={392} size={28} fill={colors.mute}>
        使っている場所
      </Label>
      <Label x={100} y={612} size={28} fill={colors.mute}>
        廃止の日
      </Label>
      <Label x={100} y={462} size={34}>
        問い合わせの画面
      </Label>
      <Label x={100} y={534} size={34}>
        夜間のまとめ処理
      </Label>
      <Label x={100} y={672} size={40} weight={700}>
        2027年1月22日
      </Label>
    </Card>
  );
}

export function ScenarioChip({ amount, focus = 0 }: { amount: number; focus?: number }) {
  return (
    <>
      <IdChip text={OLD_ID} x={324} y={300} fill={colors.old} font={28} amount={amount} />
      <Focus x={95} y={425} width={430} height={130} amount={focus} />
    </>
  );
}

// x=880..1880。文字は x=995 から、○・✕ は x=1830 を中心に置く。
export function Choices({
  amounts = [1, 1, 1],
  answer = 0,
  reject = [0, 0, 0],
  focusC = 0,
}: {
  amounts?: readonly number[];
  answer?: number;
  reject?: readonly number[];
  focusC?: number;
}) {
  return (
    <g>
      <Focus x={880} y={695} width={1000} height={190} amount={focusC} radius={22} />
      {choices.map((choice, i) => (
        <Appear key={choice.id} x={CENTER_X} y={ROW_Y[i]} amount={amounts[i]}>
          <g opacity={i === 2 ? 1 : 1 - reject[i] * 0.4}>
            <rect x={-500} y={-95} width={1000} height={190} rx={18} fill={colors.gray} />
            <circle cx={-440} r={26} fill={colors.next} />
            <text x={-440} y={10} textAnchor="middle" fontSize={30} fontWeight={600} fill="white">
              {choice.id}
            </text>
            {choice.lines.map((line, row) => (
              <text
                key={line}
                x={-385}
                y={10 + (row - (choice.lines.length - 1) / 2) * 46}
                fontSize={30}
                fill={colors.ink}
              >
                {line}
              </text>
            ))}
          </g>
          {i === 2 ? (
            <Appear x={450} amount={answer}>
              <circle r={22} fill="none" stroke={GREEN} strokeWidth={6} />
            </Appear>
          ) : (
            <Appear x={450} amount={reject[i]}>
              <path
                d="M -18 -18 L 18 18 M 18 -18 L -18 18"
                fill="none"
                stroke={RED}
                strokeWidth={6}
                strokeLinecap="round"
              />
            </Appear>
          )}
        </Appear>
      ))}
    </g>
  );
}
