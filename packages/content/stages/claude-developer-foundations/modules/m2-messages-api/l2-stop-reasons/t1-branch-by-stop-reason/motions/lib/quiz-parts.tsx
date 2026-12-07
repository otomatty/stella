import { CodePane } from "../../../../../../../../remotion/lib/code-pane";
import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import { colors } from "./parts";
import { Appear } from "./shared";

const choices = [
  { id: "A", lines: ["stop_reason の値ごとに、", "表示の処理を分ける"] },
  { id: "B", lines: ["リクエストが成功したので、", "このまま表示を続ける"] },
  { id: "C", lines: ["表示する前に、", "数秒待つ"] },
];

// 選択肢は x=1240..1840。本文は x=1332 から、最長行は x=1700 まで。○・✕ は x=1790..1830。
export function Choices({
  amounts = [1, 1, 1],
  answer = 0,
  rejectB = 0,
  rejectC = 0,
}: {
  amounts?: readonly number[];
  answer?: number;
  rejectB?: number;
  rejectC?: number;
}) {
  return (
    <g>
      {choices.map((choice, i) => (
        <Appear key={choice.id} x={1540} y={350 + i * 205} amount={amounts[i]}>
          <g opacity={i === 0 ? 1 : 1 - (i === 1 ? rejectB : rejectC) * 0.4}>
            <rect x={-300} y={-80} width={600} height={160} rx={18} fill={colors.gray} />
            <circle cx={-252} r={25} fill={colors.muted} />
            <text x={-252} y={10} textAnchor="middle" fontSize={30} fontWeight={600} fill="white">
              {choice.id}
            </text>
            {choice.lines.map((line, row) => (
              <text
                key={line}
                x={-208}
                y={10 + (row - (choice.lines.length - 1) / 2) * 42}
                fontSize={28}
                fill={colors.ink}
              >
                {line}
              </text>
            ))}
          </g>
          {i === 0 ? (
            <Appear x={270} amount={answer}>
              <circle r={20} fill="none" stroke={GREEN} strokeWidth={5} />
            </Appear>
          ) : (
            <Appear x={270} amount={i === 1 ? rejectB : rejectC}>
              <path
                d="M -16 -16 L 16 16 M 16 -16 L -16 16"
                fill="none"
                stroke={RED}
                strokeWidth={5}
                strokeLinecap="round"
              />
            </Appear>
          )}
        </Appear>
      ))}
    </g>
  );
}

const problemCode = ["const response = await ask(params);", "showAnswer(response);"];

/** 左半分。利用者の連絡と、いまのコード。 */
export function Problem({
  bubble = 1,
  code = 1,
  time,
  lit,
  fix = 0,
}: {
  bubble?: number;
  code?: number;
  time: number;
  lit?: { at: number; lines: number[] }[];
  fix?: number;
}) {
  return (
    <g>
      <Appear x={100} y={0} amount={bubble}>
        <text y={190} fontSize={26} fill={colors.ink}>
          利用者の連絡
        </text>
        <rect x={0} y={220} width={900} height={140} rx={22} fill={colors.user} />
        <text x={450} y={276} textAnchor="middle" fontSize={34} fontWeight={600} fill="white">
          返事が文の途中で終わっているのに、
        </text>
        <text x={450} y={328} textAnchor="middle" fontSize={34} fontWeight={600} fill="white">
          そのまま表示されました
        </text>
      </Appear>
      <Appear x={100} y={0} amount={code}>
        <text y={470} fontSize={26} fill={colors.ink}>
          いまのコード
        </text>
        <CodePane lines={problemCode} x={0} y={500} width={900} time={time} lit={lit} />
        <g opacity={fix}>
          <rect
            x={14}
            y={569}
            width={412}
            height={52}
            rx={10}
            fill="none"
            stroke={colors.accent}
            strokeWidth={4}
          />
        </g>
      </Appear>
    </g>
  );
}
