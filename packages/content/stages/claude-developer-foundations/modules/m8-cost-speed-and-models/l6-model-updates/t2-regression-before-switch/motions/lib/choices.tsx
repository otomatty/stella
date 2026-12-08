import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import { Card, colors, Focus, Label, MONO } from "./parts";
import { Appear } from "./shared";

const choices = [
  { id: "A", lines: ["現行の使用量に候補の単価を掛けた", "費用で比べる"] },
  {
    id: "B",
    lines: ["候補で同じ評価のセットを回し、合否・", "時間・仕事 1 件の費用を現行と並べる"],
  },
  { id: "C", lines: ["全体の正解数が増えていれば、", "時間と費用は測らずに切り替える"] },
];
const CENTER_X = 1380;
const ROW_Y = [250, 520, 790];
const ANSWER = 1;

/** 条件の札。x=60..820。 */
export function Scenario({ amount }: { amount: number }) {
  return (
    <Card x={60} y={170} w={760} h={560} amount={amount}>
      <Label x={100} y={236} size={28} fill={colors.mute}>
        トークンの単価
      </Label>
      <Label x={100} y={312} size={36}>
        候補のほうが安い
      </Label>
      <Label x={100} y={412} size={28} fill={colors.mute}>
        同じ注文の入力
      </Label>
      <Label x={100} y={498} size={34} fill={colors.old} weight={700}>
        現行
      </Label>
      <Label x={100} y={598} size={34} fill={colors.next} weight={700}>
        候補
      </Label>
      <text x={230} y={500} fontSize={52} fontWeight={700} fontFamily={MONO} fill={colors.old}>
        2,100
      </text>
      <text x={230} y={600} fontSize={52} fontWeight={700} fontFamily={MONO} fill={colors.next}>
        2,480
      </text>
    </Card>
  );
}

export function ScenarioFocus({ amount }: { amount: number }) {
  return <Focus x={95} y={440} width={430} height={180} amount={amount} />;
}

// x=880..1880。文字は x=995 から、○・✕ は x=1830 を中心に置く。
export function Choices({
  amounts = [1, 1, 1],
  answer = 0,
  reject = [0, 0, 0],
  focusAnswer = 0,
}: {
  amounts?: readonly number[];
  answer?: number;
  reject?: readonly number[];
  focusAnswer?: number;
}) {
  return (
    <g>
      <Focus x={880} y={425} width={1000} height={190} amount={focusAnswer} radius={22} />
      {choices.map((choice, i) => (
        <Appear key={choice.id} x={CENTER_X} y={ROW_Y[i]} amount={amounts[i]}>
          <g opacity={i === ANSWER ? 1 : 1 - reject[i] * 0.4}>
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
          {i === ANSWER ? (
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
