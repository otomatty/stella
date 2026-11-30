import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/choices";
import { colors } from "./lib/objects";
import { QuizCard } from "./lib/quiz-card";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { PaperTape, tapeLength } from "./lib/tape";

const DONE_CUT = "届いた日から8日以内に";
const DONE = `${DONE_CUT}申し込んでください。`;
const FONT = 24;
const X = 150;
const Y = 748;
const X2 = 820;
const FONT2 = 20;
const cutChars = Array.from(DONE_CUT).length;
const fullChars = Array.from(DONE).length;

function widthOf(text: string, font: number) {
  return (
    Array.from(text).reduce((sum, char) => sum + (/[\x20-\x7e]/u.test(char) ? 0.6 : 1), 0) * font
  );
}

function Label({ x, y, text, amount }: { x: number; y: number; text: string; amount: number }) {
  const width = widthOf(text, 22) + 28;
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect x={-width / 2} y={-20} width={width} height={40} rx={10} fill="white" />
      <text y={7} textAnchor="middle" fontSize={22} fill={colors.ink}>
        {text}
      </text>
    </Appear>
  );
}

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [0.5, 2.2, 1.2, 1.4]);
  const compact = progress(at(1), 0, 0.32);
  const show = progress(at(1), 0.32, 0.28);
  const grow = progress(at(1), 0.62, 1.15);
  const raised = progress(at(1), 1.75, 0.3);
  const shown = cutChars + Math.floor((fullChars - cutChars) * grow);
  const prefix = Array.from(DONE).slice(0, shown).join("");
  const tapeEnd = X + tapeLength(prefix || DONE_CUT, FONT);
  const limitX = tapeEnd + 32 * grow;
  const cutLen = tapeLength(DONE_CUT, FONT2);
  const cutLine = X2 + cutLen;
  return (
    <Stage>
      <QuizCard
        compact={compact}
        inputTag={progress(at(2), 0.1, 0.35)}
        outputTag={progress(at(2), 0.28, 0.35)}
      />
      <Choices answer={progress(at(0))} rejectB={progress(at(2))} rejectC={progress(at(3))} />
      {/* 縮めたスマホの下 y=748。完成テープは x=150..676、線は最大 x=708。 */}
      <Appear x={420} y={Y + 32} amount={show}>
        <g transform={`translate(-420 ${-(Y + 32)})`}>
          <g transform={`translate(${X} ${Y})`}>
            <PaperTape
              text={DONE}
              font={FONT}
              width={tapeLength(DONE, FONT)}
              written={shown / fullChars}
            />
          </g>
          <path
            d={`M ${limitX} ${Y - 4} V ${Y + 68}`}
            stroke={colors.accent}
            strokeWidth={4}
            strokeDasharray="8 8"
          />
          <Label x={413} y={Y + 112} text="max_tokens を上げる" amount={raised} />
        </g>
      </Appear>
      {/* 同じ上限で切れる小さいテープ。x=820..1064。終わりまで残す。 */}
      <Appear x={942} y={Y + 32} amount={progress(at(3), 0.15, 0.4)}>
        <g transform={`translate(-942 ${-(Y + 32)})`}>
          <g transform={`translate(${X2} ${Y})`}>
            <PaperTape text={DONE_CUT} font={FONT2} width={cutLen} written={1} />
          </g>
          <path
            d={`M ${cutLine} ${Y - 4} V ${Y + 68}`}
            stroke={colors.accent}
            strokeWidth={4}
            strokeDasharray="8 8"
          />
          <Label x={942} y={Y + 112} text="同じ上限" amount={1} />
        </g>
      </Appear>
    </Stage>
  );
}
