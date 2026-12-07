// 文と動きの対応 (左に配る画面、右に Claude)
// 0 「注文サポートの画面から、Claude を呼んで答えを出しています。」青い窓 (注文サポート) と Claude が出て、矢印が伸びる。
// 1 「Claude を呼ぶキーは、画面のコードに入れています。」窓の中に琥珀色のキーの札が出る。
// 2 「この画面を、たくさんの利用者に配ります。」同じ窓が上に 2 つ増え、どれにもキーの札がある。
// 3 「配っても、キーは読まれないようにしたいと思います。」3 つのキーの札にピンクの破線の枠が付く。
// 4 「どうすればよいでしょうか。」右上にピンクの「?」。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 下の窓 [310,440,620,400]、上の窓 [200,145,400,280]・[640,145,400,280]、Claude 中心 [1500,640]
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  Arr,
  ClaudeBox,
  colors,
  KeyTag,
  keyTagWidth,
  progress,
  QuestionMark,
  Stage,
  useBeats,
  Win,
} from "./lib/kit";

const WINDOWS = [
  { x: 620, y: 650, w: 620, h: 400, font: 26 },
  { x: 400, y: 290, w: 400, h: 280, font: 22 },
  { x: 840, y: 290, w: 400, h: 280, font: 22 },
];

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [2.6, 2.6, 2.2, 2.6, 1.4]);
  const key = progress(at(1), 0.2, 0.4);
  const more = progress(at(2), 0, 0.5);
  const guard = progress(at(3), 0.2, 0.4);
  return (
    <Stage>
      {WINDOWS.map((win, i) => (
        <Win
          key={win.y + win.x}
          x={win.x}
          y={win.y}
          w={win.w}
          h={win.h}
          title="注文サポート"
          color={colors.blue}
          titleFont={win.font}
          amount={i === 0 ? progress(at(0), 0, 0.5) : more}
        >
          <rect
            x={-win.w * 0.3}
            y={-win.h * 0.26}
            width={win.w * 0.6}
            height={win.h * 0.2}
            rx={12}
            fill={colors.gray}
          />
          <rect
            x={-win.w * 0.22}
            y={-win.h * 0.2}
            width={win.w * 0.44}
            height={win.h * 0.06}
            rx={6}
            fill="white"
          />
          <KeyTag
            x={0}
            y={win.h * 0.14}
            color={colors.amber}
            font={i === 0 ? 26 : 22}
            amount={i === 0 ? key : more}
          />
          <Appear amount={guard}>
            <rect
              x={-keyTagWidth(i === 0 ? 26 : 22) / 2 - 12}
              y={win.h * 0.14 - (i === 0 ? 26 : 22) * 1.1 - 10}
              width={keyTagWidth(i === 0 ? 26 : 22) + 24}
              height={(i === 0 ? 26 : 22) * 2.2 + 20}
              rx={14}
              fill="none"
              stroke={colors.accent}
              strokeWidth={4}
              strokeDasharray="12 10"
            />
          </Appear>
        </Win>
      ))}
      <ClaudeBox x={1500} y={600} amount={progress(at(0), 0.3, 0.5)} />
      <Arr x1={950} y1={650} x2={1320} y2={650} amount={progress(at(0), 0.8, 0.6)} />
      <QuestionMark x={1500} y={290} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
