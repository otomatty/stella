// 文と動きの対応 (左にコード、右に図。コードの枠は [60,300,940,~430]、1 行 51px)
// 0 「ブロックごとに、引用があるかを確かめるコードです。」1・2 行目を明るくする。右に青の説明のカードが 2 枚と、利用者の画面が出る。
// 1 「2 つの説明は、画面にどう出るでしょうか。」利用者の画面に「?」が出る。
// 2 「1 つ目は、引用が付いているので、そのまま表示します。」2・3 行目を明るくする。1 枚目に橙の札「citations あり」が付き、写しが画面に入る。
// 3 「2 つ目には、引用がありません。」2 枚目に灰色の札「citations なし」と赤の✕が付く。
// 4 「この説明は表示せず、決まった返事に置き換えます。」4・5 行目を明るくする。画面に決まった返事が入る。
// (回答不能を呼ぶ文は用語の表示で、部品の文には数えない)
// 5 「根拠を示せるブロックが、1 つもない場合も同じです。」1 枚目の写しが消え、決まった返事が 1 段目に上がる。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, colors, Pill, Question } from "./lib/kit";
import { claimLines } from "./lib/data";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "for (const block of response.content) {",
  "  if (block.citations) {",
  "    show(block.text);",
  "  } else {",
  '    show("資料に該当する記載がありません");',
  "  }",
  "}",
];
const SCREEN = { x: 1440, y: 700, w: 640, h: 330 };

export default function Predict({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.2, 2.4, 3.4, 2.2, 3.0, 3.4]);
  const first = progress(at(2), 0.5, 0.45) * (1 - progress(at(5), 0, 0.35));
  const reply = progress(at(4), 0.5, 0.45);
  const lift = progress(at(5), 0.2, 0.5);
  return (
    <Stage>
      <text x={60} y={250} fontSize={26} fill={colors.ink}>
        表示する前の確認
      </text>
      <CodePane
        lines={code}
        x={60}
        y={280}
        width={940}
        fontSize={34}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1] },
          { at: beats[2].start, lines: [1, 2] },
          { at: beats[3].start, lines: [1, 3] },
          { at: beats[4].start, lines: [3, 4, 5] },
          { at: beats[5].start, lines: [0, 1, 2, 3, 4, 5, 6] },
        ]}
      />
      {[0, 1].map((i) => (
        <Appear key={i} x={1440} y={230 + i * 180} amount={progress(at(0), i * 0.3, 0.45)}>
          <Card
            width={560}
            lines={claimLines(i)}
            font={32}
            fill={colors.blue}
            textColor="white"
            mark={i === 1 ? false : undefined}
            markAmount={progress(at(3), 0.3, 0.4)}
          />
        </Appear>
      ))}
      <Appear x={1160} y={160} amount={progress(at(2), 0, 0.4)}>
        <Pill text="citations あり" color={colors.amber} />
      </Appear>
      <Appear x={1160} y={340} amount={progress(at(3), 0, 0.4)}>
        <Pill text="citations なし" color={colors.muted} />
      </Appear>
      <Appear x={SCREEN.x} y={SCREEN.y} amount={progress(at(0), 0.6, 0.45)}>
        <rect
          x={-SCREEN.w / 2}
          y={-SCREEN.h / 2}
          width={SCREEN.w}
          height={SCREEN.h}
          rx={22}
          fill="white"
          stroke={colors.faint}
          strokeWidth={4}
        />
        <text x={-SCREEN.w / 2 + 28} y={-SCREEN.h / 2 + 44} fontSize={26} fill={colors.muted}>
          利用者の画面
        </text>
      </Appear>
      <g opacity={progress(at(1), 0, 0.4) * (1 - progress(at(2), 0, 0.2))}>
        <g transform={`translate(${SCREEN.x} ${SCREEN.y + 20})`}>
          <Question size={44} />
        </g>
      </g>
      <Appear x={SCREEN.x} y={SCREEN.y - 50} amount={first}>
        <Card
          width={520}
          lines={claimLines(0)}
          font={30}
          fill={colors.blue}
          textColor="white"
          mark
        />
      </Appear>
      <Appear x={SCREEN.x} y={SCREEN.y + 60 - 110 * lift} amount={reply}>
        <Card width={560} lines={["資料に該当する記載がありません"]} font={28} />
      </Appear>
    </Stage>
  );
}
