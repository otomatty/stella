import { CodePane, codePaneHeight } from "../../../../../../../../remotion/lib/code-pane";
import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../../remotion/motions";
import { C } from "./diagram";
import { Appear, progress, Stage, useBeats, useSeconds } from "./shared";

export type Block = {
  title: string;
  lines: string[];
  kind: "bubble" | "card" | "code";
  b: number;
};
export type Choice = { id: string; lines: string[] };

const LEFT = { x: 100, width: 1000 };

function blockHeight(block: Block) {
  return block.kind === "code"
    ? codePaneHeight(block.lines.length, 28)
    : block.lines.length * 44 + 44;
}

function Blocks({ blocks, amounts, time }: { blocks: Block[]; amounts: number[]; time: number }) {
  let y = 170;
  return (
    <g>
      {blocks.map((block, i) => {
        const top = y;
        y += blockHeight(block) + 100;
        return (
          <Appear key={block.title} amount={amounts[i]}>
            <text x={LEFT.x} y={top + 26} fontSize={26} fill={C.ink}>
              {block.title}
            </text>
            {block.kind === "code" ? (
              <CodePane
                lines={block.lines}
                x={LEFT.x}
                y={top + 44}
                width={LEFT.width}
                fontSize={28}
                time={time}
              />
            ) : (
              <>
                <rect
                  x={LEFT.x}
                  y={top + 44}
                  width={LEFT.width}
                  height={blockHeight(block)}
                  rx={22}
                  fill={block.kind === "bubble" ? C.blue : "white"}
                  stroke={block.kind === "bubble" ? C.blue : C.gray}
                  strokeWidth={5}
                />
                {block.lines.map((line, row) => (
                  <text
                    key={line}
                    x={LEFT.x + 36}
                    y={top + 44 + 22 + row * 44 + 32}
                    fontSize={32}
                    fontWeight={600}
                    fill={block.kind === "bubble" ? "white" : C.ink}
                  >
                    {line}
                  </text>
                ))}
              </>
            )}
          </Appear>
        );
      })}
    </g>
  );
}

// x=1240..1840。○・✕ は x=1790..1830。
function Choices({
  choices,
  amounts,
  answer = 0,
  rejects = [],
}: {
  choices: Choice[];
  amounts: number[];
  answer?: number;
  rejects?: number[];
}) {
  return (
    <g>
      {choices.map((choice, i) => (
        <Appear key={choice.id} x={1540} y={350 + i * 205} amount={amounts[i]}>
          <g opacity={1 - (rejects[i] ?? 0) * 0.6}>
            <rect x={-300} y={-80} width={600} height={160} rx={18} fill={C.gray} />
            <circle cx={-252} r={25} fill={C.violet} />
            <text x={-252} y={10} textAnchor="middle" fontSize={30} fontWeight={600} fill="white">
              {choice.id}
            </text>
            {choice.lines.map((line, row) => (
              <text
                key={line}
                x={-208}
                y={10 + (row - (choice.lines.length - 1) / 2) * 42}
                fontSize={28}
                fill={C.ink}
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
            <Appear x={270} amount={rejects[i] ?? 0}>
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

/** 問題の場面。blocks は b 文目に出て、選択肢は最後の文で順に出る。 */
export function QuizScene({
  beats,
  blocks,
  choices,
}: {
  beats: MotionProps["beats"];
  blocks: Block[];
  choices: Choice[];
}) {
  const time = useSeconds();
  const at = useBeats(
    beats,
    beats.map(() => 2.4),
  );
  const last = beats.length - 1;
  return (
    <Stage>
      <Blocks
        blocks={blocks}
        amounts={blocks.map((block) => progress(at(block.b), 0, 0.45))}
        time={time}
      />
      <Choices
        choices={choices}
        amounts={choices.map((_, i) => progress(at(last), i * 0.5, 0.4))}
      />
    </Stage>
  );
}

/** 答えの場面。1 文目で正解に○、rejectBeats の文で ✕ を付ける (rejectBeats[i] は選択肢 i の文の番号)。 */
export function AnswerScene({
  beats,
  blocks,
  choices,
  rejectBeats,
}: {
  beats: MotionProps["beats"];
  blocks: Block[];
  choices: Choice[];
  rejectBeats: (number | undefined)[];
}) {
  const time = useSeconds();
  const at = useBeats(
    beats,
    beats.map(() => 3.2),
  );
  return (
    <Stage>
      <Blocks blocks={blocks} amounts={blocks.map(() => 1)} time={time} />
      <Choices
        choices={choices}
        amounts={choices.map(() => 1)}
        answer={progress(at(0), 0, 0.3)}
        rejects={choices.map((_, i) => {
          const b = rejectBeats[i];
          return b === undefined ? 0 : progress(at(b), 1.0, 0.3);
        })}
      />
    </Stage>
  );
}
