// 文と動きの対応 (左にロボットの机、中央に応答のカード 3 枚、右に利用者の画面)
// 0 「注文サポートに、Claude の応答が 3 つ届きました。」机とロボットが出て、カード 3 枚が上から順に出る。
// 1 「どの応答にも、止まった理由の札が付いています。」3 枚のカードに、値の札 (end_turn・max_tokens・refusal) が付く。
// 2 「いまは、3 つとも、そのまま利用者の画面に出しています。」右に利用者の画面が出て、矢印 3 本と同じ見た目の吹き出し 3 つが出る。
// 3 「止まった理由ごとに、次にすることを分けたいと思います。」利用者の画面と矢印が消え、ピンクの破線の枠が 3 つ出る。
// 4 「どうすればよいでしょうか。」破線の枠の中にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// カード: 中心 x=1000、行の中心 y=330・530・730、幅 380、高さ 125 (札は上に 約 34)
// 利用者の画面: [1440,190,360,660]
// 破線の枠: [1330,267,440,126] など 3 行

import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, colors, Desk, ReplyCard, reasonColors, replies } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const ROWS = [330, 530, 730];
const CARD_X = 1000;
const PHONE = { x: 1440, y: 190, width: 360, height: 660 };

function Phone({ amounts }: { amounts: readonly number[] }) {
  const inner = {
    x: PHONE.x + 16,
    y: PHONE.y + 16,
    width: PHONE.width - 32,
    height: PHONE.height - 32,
  };
  return (
    <g>
      <rect {...PHONE} rx={44} fill="#1A1A1E" />
      <rect {...inner} rx={30} fill="white" />
      <text
        x={PHONE.x + PHONE.width / 2}
        y={PHONE.y + 64}
        textAnchor="middle"
        fontSize={24}
        fontWeight={600}
        fill={colors.ink}
      >
        注文サポート
      </text>
      {replies.map((reply, i) => (
        <Appear key={reply.reason} x={PHONE.x + PHONE.width / 2} y={ROWS[i]} amount={amounts[i]}>
          <rect x={-150} y={-46} width={300} height={92} rx={16} fill={colors.gray} />
          {reply.lines.map((line, row) => (
            <text
              key={line}
              y={6 + (row - 0.5) * 30}
              textAnchor="middle"
              fontSize={21}
              fontWeight={600}
              fill={colors.ink}
            >
              {line}
            </text>
          ))}
        </Appear>
      ))}
    </g>
  );
}

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [2.4, 2.2, 2.4, 1.6, 1.2]);
  const phone = progress(at(2), 0, 0.4) * (1 - progress(at(3), 0, 0.4));
  const split = progress(at(3), 0.25, 0.4);
  return (
    <Stage>
      <Appear x={330} y={780} amount={progress(at(0), 0, 0.5)}>
        <Desk />
      </Appear>
      {replies.map((reply, i) => (
        <Appear
          key={reply.reason}
          x={CARD_X}
          y={ROWS[i]}
          amount={progress(at(0), 0.5 + i * 0.4, 0.4)}
        >
          <ReplyCard
            lines={reply.lines}
            tab={`stop_reason: ${reply.reason}`}
            tabColor={reasonColors[reply.reason]}
            tabAmount={progress(at(1), i * 0.4, 0.4)}
          />
        </Appear>
      ))}
      <g opacity={phone}>
        <Phone amounts={[0, 1, 2].map((i) => progress(at(2), 0.3 + i * 0.35, 0.4))} />
        {ROWS.map((y, i) => (
          <Arrow
            key={y}
            x1={CARD_X + 210}
            x2={PHONE.x - 20}
            y={y}
            amount={progress(at(2), 0.1 + i * 0.35, 0.4)}
          />
        ))}
      </g>
      {ROWS.map((y, i) => (
        <Appear key={y} x={1550} y={y} amount={split}>
          <rect
            x={-220}
            y={-63}
            width={440}
            height={126}
            rx={16}
            fill="none"
            stroke={colors.accent}
            strokeWidth={4}
            strokeDasharray="12 10"
          />
          <text
            y={28}
            textAnchor="middle"
            fontSize={84}
            fontWeight={700}
            fill={colors.accent}
            opacity={progress(at(4), i * 0.2, 0.4)}
          >
            ?
          </text>
        </Appear>
      ))}
    </Stage>
  );
}
