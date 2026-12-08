// 文と動きの対応 (左にコード、右に図)
// beats は term の文を除いた 4 文 (beats[0]=0, [1]=1, [2]=2, [3]=4)
// 0 「GroupBooth を作ると、子のコンストラクタが動きます。」6 行目 constructor() に紫の下線。図の枠 booth が出る (値のマスは空)。
// 1 「まず、親のコンストラクタに R2 を渡します。」7 行目 "R2" にピンクの下線 (0 の下線は消える)。
// 2 「親の初期化で roomCode に R2 が入ります。」2 行目 roomCode に青の下線。上の段の値に "R2"、横に ①。
// 3 「親のコンストラクタを呼ぶときは super を使います。」(term の文は beats に入らない。beats[2] の終わりから始める) 7 行目 super にピンクの下線。
// 4 「親の初期化が済んでから、this.maxReaders に 4 を入れます。」8 行目 this.maxReaders に紫の下線。下の段の値に 4、横に ②。
//
// 各文のあいだ、下線の行を明るくして帯と左の印を出し、ほかの行は暗くする (CodePane の lit)。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,446]、1 行 39px)
// 0: 枠 [1130,300,690,340]、見出し [1160,316,200,44]、札 roomCode [1160,390,230,60]、札 maxReaders [1160,520,290,60]、空の値のマス [1430,380,360,80]・[1480,510,310,80]。
// 2: 上の値 "R2"、丸数字 ① 中心 (1085,420)。
// 4: 下の値 4、丸数字 ② 中心 (1085,550)。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { BoothDiagram, blue, Canvas, pink, useMotionTime, violet } from "./booth-parts";

const lines = [
  "class BoothUse {",
  "  constructor(public readonly roomCode: string) {}",
  "}",
  "class GroupBooth extends BoothUse {",
  "  maxReaders: number;",
  "  constructor() {",
  '    super("R2");',
  "    this.maxReaders = 4;",
  "  }",
  "}",
];

export default function BoothParentFirst({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.5, 1.5, 1.5, 1.5]);
  return (
    <Canvas>
      <CodePane
        lines={lines}
        x={24}
        y={257}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [5] },
          { at: beats[1].start, lines: [6] },
          { at: beats[2].start, lines: [1] },
          { at: beats[2].end, lines: [6] },
          { at: beats[3].start, lines: [7] },
        ]}
        underlines={[
          {
            line: 5,
            text: "constructor()",
            color: violet,
            from: beats[0].start,
            to: beats[1].start,
          },
          { line: 6, text: '"R2"', color: pink, from: beats[1].start, to: beats[2].start },
          { line: 1, text: "roomCode", color: blue, from: beats[2].start, to: beats[2].end },
          { line: 6, text: "super", color: pink, from: beats[2].end, to: beats[3].start },
          { line: 7, text: "this.maxReaders", color: violet, from: beats[3].start },
        ]}
      />
      <BoothDiagram
        show={progress(0, 0.2, 0.7)}
        parentSet={progress(2, 0.2, 0.6)}
        parentNumeral={progress(2, 0.3, 0.7)}
        childSet={progress(3, 0.2, 0.6)}
        childNumeral={progress(3, 0.3, 0.7)}
      />
    </Canvas>
  );
}
