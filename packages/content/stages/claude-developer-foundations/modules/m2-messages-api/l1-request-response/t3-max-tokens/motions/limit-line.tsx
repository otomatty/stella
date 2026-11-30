import { GREEN } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors } from "./lib/objects";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import {
  FAINT,
  LimitLine,
  LONG_TEXT,
  PaperTape,
  SHORT_TEXT,
  tapeLength,
  UNWRITTEN,
} from "./lib/tape";

const LEFT = 160;
const FONT = 36;
// 上のテープの右端が上限の線に接する。書かれなかった続きはその右。
const LIMIT = LEFT + tapeLength(LONG_TEXT, FONT);
const SHORT_END = LEFT + tapeLength(SHORT_TEXT, FONT);

export default function Limit({ beats }: MotionProps) {
  const at = useBeats(beats, [0.6, 2.6, 0.6, 2.6]);
  const mark = progress(at(2), 0, 0.4);
  const finished = progress(at(3), 2.1, 0.4);
  const missed = progress(at(1), 2, 0.35);
  return (
    <Stage>
      <Appear x={LEFT} y={300} amount={progress(at(0), 0, 0.5)}>
        <text y={-35} fontSize={26} fill={colors.ink}>
          出力
        </text>
        <PaperTape text={LONG_TEXT} width={LIMIT - LEFT} written={progress(at(1), 0, 2.3)} />
      </Appear>
      {/* 基準線はテープの字と同じ y=343。線の枠 (x+18) の右、2文め以降。 */}
      <Appear x={LIMIT + 32} y={343} amount={missed}>
        <text fontSize={FONT} fill={FAINT}>
          {UNWRITTEN}
        </text>
      </Appear>
      <Appear x={LEFT} y={620} amount={progress(at(3), 0, 0.4)}>
        <PaperTape text={SHORT_TEXT} width={LIMIT - LEFT} written={progress(at(3), 0.4, 1.6)} />
      </Appear>
      {/* 一本の線を上下のテープより手前に描き、下段の空きにも残す。 */}
      <Appear x={LIMIT} y={240} amount={progress(at(0), 0, 0.5)}>
        <LimitLine
          height={500}
          highlight={progress(at(0), 0.1, 0.4) * (1 - progress(at(1), 0, 0.4))}
        />
      </Appear>
      <Appear x={LIMIT} y={332} amount={mark}>
        <rect
          x={-18}
          y={-40}
          width={36}
          height={80}
          rx={6}
          fill="none"
          stroke={colors.accent}
          strokeWidth={4}
        />
        <rect x={-74} y={72} width={148} height={44} rx={10} fill="white" />
        <text y={102} textAnchor="middle" fontSize={26} fill={colors.accent}>
          文の途中
        </text>
      </Appear>
      <Appear x={SHORT_END} y={724} amount={finished}>
        <rect x={-84} y={-22} width={168} height={44} rx={10} fill={GREEN} />
        <text y={9} textAnchor="middle" fontSize={26} fill="white">
          書き終わり
        </text>
      </Appear>
    </Stage>
  );
}
