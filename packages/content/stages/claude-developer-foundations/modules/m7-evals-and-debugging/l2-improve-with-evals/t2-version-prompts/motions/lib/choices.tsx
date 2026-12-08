import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import { colors, Pill } from "./parts";
import { Appear } from "./shared";

export const choiceTexts = [
  ["新しい指示を orders-v3 で", "実行し直し、ケースごとに比べる"],
  ["orders-v4 で落ちた件を見て、", "新しい指示を直す"],
  ["合格が 1 件少ないので、", "前の指示に戻す"],
] as const;

/** 選択肢 3 枚。x=1060..1860、中心 y=300・520・740。正解は A。 */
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
  const rejects = [0, rejectB, rejectC];
  return (
    <g>
      {choiceTexts.map((lines, i) => (
        <Appear key={lines[0]} x={1460} y={300 + i * 220} amount={amounts[i]}>
          <g opacity={1 - rejects[i] * 0.4}>
            <rect x={-400} y={-90} width={800} height={180} rx={18} fill={colors.gray} />
            <circle cx={-350} r={27} fill={colors.model} />
            <text x={-350} y={11} textAnchor="middle" fontSize={32} fontWeight={600} fill="white">
              {"ABC"[i]}
            </text>
            {lines.map((line, row) => (
              <text key={line} x={-300} y={11 + (row - 0.5) * 48} fontSize={34} fill={colors.ink}>
                {line}
              </text>
            ))}
          </g>
          {i === 0 ? (
            <Appear x={350} amount={answer}>
              <circle r={22} fill="none" stroke={GREEN} strokeWidth={6} />
            </Appear>
          ) : (
            <Appear x={350} amount={rejects[i]}>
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

const RUNS = [
  { title: "実行 41", prompt: "指示 p1", set: "orders-v3", passed: "18 / 20" },
  { title: "実行 42", prompt: "指示 p2", set: "orders-v4", passed: "17 / 20" },
];

/** 実行の記録 2 枚。x=60..960、中心 y=330・610。setRing: 0〜1 で 2 枚の評価のセットの札をピンクの枠で囲む。 */
export function Runs({
  amounts = [1, 1],
  ring = 0,
  numbers = 0,
  setRing = 0,
}: {
  amounts?: readonly number[];
  ring?: number;
  numbers?: number;
  setRing?: number;
}) {
  return (
    <g>
      {RUNS.map((run, i) => (
        <Appear key={run.title} x={510} y={330 + i * 280} amount={amounts[i]}>
          <rect x={-450} y={-110} width={900} height={220} rx={20} fill={colors.soft} />
          <text x={-410} y={-48} fontSize={34} fontWeight={700} fill={colors.ink}>
            {run.title}
          </text>
          <text x={410} y={-40} textAnchor="end" fontSize={48} fontWeight={700} fill={colors.ink}>
            {run.passed}
          </text>
          <Pill x={-410} y={-14} w={250} text={run.prompt} fill={colors.prompt} font={30} />
          <Pill
            x={-130}
            y={-14}
            w={330}
            text={run.set}
            fill={colors.gray}
            ink={colors.ink}
            font={30}
            mono
          />
          <rect
            x={-138}
            y={-22}
            width={346}
            height={76}
            rx={38}
            fill="none"
            stroke={colors.accent}
            strokeWidth={5}
            opacity={setRing}
          />
          {i === 1 ? (
            <g opacity={ring}>
              <rect
                x={-418}
                y={-22}
                width={246}
                height={76}
                rx={38}
                fill="none"
                stroke={colors.accent}
                strokeWidth={5}
              />
              <rect
                x={-138}
                y={-22}
                width={346}
                height={76}
                rx={38}
                fill="none"
                stroke={colors.accent}
                strokeWidth={5}
              />
            </g>
          ) : null}
          <rect
            x={150}
            y={-90}
            width={290}
            height={80}
            rx={14}
            fill="none"
            stroke={colors.accent}
            strokeWidth={5}
            opacity={numbers}
          />
        </Appear>
      ))}
    </g>
  );
}
