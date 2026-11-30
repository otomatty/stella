import { GREEN } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors } from "./lib/objects";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { LimitLine, PaperTape, tapeLength } from "./lib/tape";

const LEFT = 150;
const RIGHT = 1040;
const WORD = "返品";
const WORD_FONT = 36;
const LONG_FONT = 26;
const ROW_A = "返品は、注文履歴の画面から申し込めます。";
const ROW_B = "届いた日から8日以内に申し込んでください。";
const wordEnd = LEFT + tapeLength(WORD, WORD_FONT);
const leftLine = wordEnd + 28;
const endA = RIGHT + tapeLength(ROW_A, LONG_FONT);
const endB = RIGHT + tapeLength(ROW_B, LONG_FONT);
const rightLine = Math.max(endA, endB) + 44;
const TAPE_A = 430;
const TAPE_B = 518;

function Done({ x, y, amount }: { x: number; y: number; amount: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect x={-84} y={-22} width={168} height={44} rx={10} fill={GREEN} />
      <text y={9} textAnchor="middle" fontSize={26} fill="white">
        書き終わり
      </text>
    </Appear>
  );
}

export default function PerTask({ beats }: MotionProps) {
  const at = useBeats(beats, [0.7, 1.4, 2.1]);
  const intro = progress(at(0), 0, 0.45);
  const writeLeft = progress(at(1), 0.1, 0.55);
  const doneLeft = progress(at(1), 0.75, 0.3);
  const write = progress(at(2), 0.1, 1.65);
  const writeA = Math.min(1, write / 0.46);
  const writeB = Math.max(0, (write - 0.46) / 0.54);
  const doneRight = progress(at(2), 1.75, 0.3);
  return (
    <Stage>
      <Appear x={LEFT} y={268} amount={intro}>
        <text fontSize={32} fontWeight={600} fill={colors.ink}>
          問い合わせの種類を分ける
        </text>
      </Appear>
      <Appear x={RIGHT} y={268} amount={intro}>
        <text fontSize={32} fontWeight={600} fill={colors.ink}>
          返品の手順を説明する
        </text>
      </Appear>
      {/* 左の線 x=282。札は x=147..417、y=354..396。テープ y=430..494。 */}
      <Appear x={LEFT} y={TAPE_A} amount={intro}>
        <PaperTape
          text={WORD}
          font={WORD_FONT}
          width={tapeLength(WORD, WORD_FONT)}
          written={writeLeft}
          minLength={64}
        />
      </Appear>
      <Appear x={leftLine} y={TAPE_A - 16} amount={intro}>
        <LimitLine height={80} label="max_tokens: 10" highlight={doneLeft} />
      </Appear>
      <Done x={wordEnd} y={548} amount={doneLeft} />
      {/* 右の線は2段とも右。札は y=354..396 で x=1800 以内。 */}
      <Appear x={RIGHT} y={TAPE_A} amount={intro}>
        <PaperTape
          text={ROW_A}
          font={LONG_FONT}
          width={tapeLength(ROW_A, LONG_FONT)}
          written={writeA}
          minLength={80}
        />
      </Appear>
      <Appear x={RIGHT} y={TAPE_B} amount={intro}>
        <PaperTape
          text={ROW_B}
          font={LONG_FONT}
          width={tapeLength(ROW_B, LONG_FONT)}
          written={writeB}
          minLength={80}
        />
      </Appear>
      <Appear x={rightLine} y={TAPE_A - 16} amount={intro}>
        <LimitLine height={168} label="max_tokens: 1024" highlight={doneRight} />
      </Appear>
      <Done x={endB} y={632} amount={doneRight} />
    </Stage>
  );
}
