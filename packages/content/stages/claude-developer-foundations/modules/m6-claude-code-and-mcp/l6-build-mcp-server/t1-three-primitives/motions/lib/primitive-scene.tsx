import { CodePane } from "../../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../../remotion/motions";
import {
  Appear,
  Arrow,
  Claude,
  colors,
  Focus,
  Person,
  progress,
  Stage,
  useBeats,
  useSeconds,
} from "./kit";

const LINES = [
  '"method": "tools/call",',
  '"params": { "name": "lookup_order" }',
  '"method": "resources/read",',
  '"params": { "uri": "orders://policy/returns" }',
  '"method": "prompts/get",',
  '"params": { "name": "return_notice" }',
];
const ROWS = [330, 560, 790] as const;
const CARD = [
  {
    name: "ツール",
    note: "注文の記録を調べる",
    color: colors.tool,
    call: "tools/call",
    user: "Claude",
  },
  {
    name: "リソース",
    note: "返品の規則",
    color: colors.resource,
    call: "resources/read",
    user: "アプリ",
  },
  {
    name: "プロンプト",
    note: "連絡文のひな形",
    color: colors.prompt,
    call: "prompts/get",
    user: "担当者",
  },
] as const;

function PrimitiveCard({ row, amount, focus }: { row: number; amount: number; focus: number }) {
  const card = CARD[row];
  return (
    <Appear x={1075} y={ROWS[row] - 75} amount={amount}>
      <rect width={390} height={150} rx={20} fill={card.color} />
      <text x={36} y={64} fontSize={42} fontWeight={700} fill="white">
        {card.name}
      </text>
      <text x={36} y={112} fontSize={30} fill="white">
        {card.note}
      </text>
      <Focus x={0} y={0} w={390} h={150} amount={focus} radius={24} />
    </Appear>
  );
}

function AppWindow({ focus }: { focus: number }) {
  return (
    <g>
      <rect x={-68} y={-52} width={136} height={104} rx={12} fill={colors.muted} />
      <rect x={-56} y={-26} width={112} height={68} rx={5} fill="white" />
      <circle cx={-52} cy={-39} r={4} fill="white" />
      <circle cx={-38} cy={-39} r={4} fill="white" />
      <circle cx={-24} cy={-39} r={4} fill="white" />
      <Focus x={-74} y={-58} w={148} h={116} amount={focus} />
    </g>
  );
}

/**
 * ツール・リソース・プロンプトの 1 つぶんを足す場面。step = 0 / 1 / 2。
 * 前の場面で出した札・使う側・矢印は、そのまま (完成した状態で) 残す。
 * 部品の beats: 0 札、1 使う側と矢印、2 要求の下線、3 (step 2 だけ) 使う側をまとめて囲む。
 */
export function PrimitiveScene({ beats, step }: MotionProps & { step: 0 | 1 | 2 }) {
  const time = useSeconds();
  const at = useBeats(beats);
  const state = (row: number, beat: number, delay = 0, duration = 0.4) =>
    row < step ? 1 : row === step ? progress(at(beat), delay, duration) : 0;
  const focusOf = (row: number, beat: number) =>
    row === step
      ? progress(at(beat), 0, 0.3) * (1 - (beats[beat + 1] ? progress(at(beat + 1), 0, 0.3) : 0))
      : 0;
  const lines = LINES.slice(0, step * 2 + 2);
  const lit = [{ at: beats[0].start, lines: [step * 2, step * 2 + 1] }];
  if (step === 2) lit.push({ at: beats[3].start, lines: [0, 2, 4] });
  const underlines = [0, 1, 2]
    .filter((row) => row <= step)
    .map((row) => ({
      line: row * 2,
      text: CARD[row].call,
      color: CARD[row].color,
      from: row === step ? beats[2].start : 0,
    }));
  return (
    <Stage>
      <CodePane
        lines={lines}
        x={40}
        y={300}
        width={976}
        time={time}
        lit={lit}
        underlines={underlines}
      />
      <Appear amount={step === 0 ? progress(at(0), 0, 0.4) : 1}>
        <rect
          x={1050}
          y={170}
          width={440}
          height={700}
          rx={28}
          fill="none"
          stroke={colors.gray}
          strokeWidth={5}
        />
        <text x={1270} y={222} textAnchor="middle" fontSize={30} fill={colors.ink}>
          注文サポートのサーバー
        </text>
      </Appear>
      {[0, 1, 2].map((row) => (
        <PrimitiveCard
          key={row}
          row={row}
          amount={state(row, 0, row === 0 ? 0.1 : 0)}
          focus={focusOf(row, 0)}
        />
      ))}
      {[0, 1, 2].map((row) => {
        const amount = state(row, 1);
        return (
          <g key={CARD[row].user}>
            <g transform={`translate(1760 ${ROWS[row] - 20})`} opacity={amount}>
              {row === 0 ? <Claude size={170} /> : null}
              {row === 1 ? <AppWindow focus={focusOf(row, 1)} /> : null}
              {row === 2 ? <Person amount={1} focus={focusOf(row, 1)} /> : null}
              {row === 0 ? (
                <Focus x={-80} y={-84} w={160} h={160} amount={focusOf(row, 1)} />
              ) : null}
            </g>
            <text
              x={1760}
              y={ROWS[row] + 98}
              textAnchor="middle"
              fontSize={30}
              fontWeight={600}
              fill={colors.ink}
              opacity={amount}
            >
              {CARD[row].user}
            </text>
            <Arrow
              from={{ x: 1642, y: ROWS[row] - 20 }}
              to={{ x: 1510, y: ROWS[row] - 20 }}
              color={CARD[row].color}
              amount={row < step ? 1 : row === step ? progress(at(1), 0.2, 0.5) : 0}
            />
          </g>
        );
      })}
      {step === 2 ? (
        <rect
          x={1655}
          y={190}
          width={214}
          height={760}
          rx={24}
          fill="none"
          stroke={colors.accent}
          strokeWidth={5}
          opacity={progress(at(3), 0, 0.4)}
        />
      ) : null}
    </Stage>
  );
}
