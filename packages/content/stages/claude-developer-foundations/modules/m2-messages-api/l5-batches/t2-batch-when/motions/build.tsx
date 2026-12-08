// 文と動きの対応 (左にコード、右に問い合わせ → リクエスト → 束の図。コードの枠は [24,330,976,~371]、1 行 45px)
// 0 「コードでは、問い合わせの配列は tickets です。」0 行目を明るくし、tickets に青の下線。右に問い合わせの札が 3 枚出る。
// 1 「map で、問い合わせ 1 件を、1 つのリクエストに変えます。」0・5 行目を明るくし、矢印とリクエストのカードが 3 枚出る。
// 2 「params には、いつもの Messages API と同じ引数を書きます。」2〜4 行目を明るくし、params に紫の下線。カードの「params」が光る。
// 3 「束にした requests を、batches.create に渡します。」6 行目を明るくし、カードを囲む枠 (requests) と Claude への矢印が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 札 [1060,300,220,~330]、カード [1420,300,300,~330]、束の枠 [1380,270,380,400]、Claude [1470,780,300,100]

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card } from "./lib/cards";
import { code, PANE } from "./lib/code";
import { Arrow, Caption, colors, Ticket } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const ROWS = [340, 470, 600];

export default function Build({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.2, 4.0, 4.0, 3.4]);
  const bundle = progress(at(3), 0, 0.5);
  return (
    <Stage>
      <CodePane
        {...PANE}
        lines={code}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [0, 5] },
          { at: beats[2].start, lines: [2, 3, 4] },
          { at: beats[3].start, lines: [6] },
        ]}
        underlines={[
          { line: 0, text: "tickets", color: colors.blue, from: beats[0].start },
          { line: 2, text: "params", color: colors.violet, from: beats[2].start },
        ]}
      />
      {ROWS.map((y, i) => (
        <g key={y}>
          <Appear x={1170} y={y} amount={progress(at(0), i * 0.4, 0.4)}>
            <Ticket
              label={`ticket-${i + 1}`}
              color={colors.blue}
              width={220}
              height={84}
              font={28}
            />
          </Appear>
          <Arrow x1={1300} x2={1420} y={y} amount={progress(at(1), i * 0.3, 0.4)} />
          <Card
            x={1580}
            y={y}
            title="リクエスト"
            width={260}
            height={100}
            band={colors.violet}
            amount={progress(at(1), 0.3 + i * 0.3, 0.4)}
            frame={progress(at(2), 0, 0.3) * (1 - progress(at(3), 0, 0.3))}
          />
        </g>
      ))}
      <Appear x={1580} y={470} amount={bundle}>
        <rect
          x={-170}
          y={-190}
          width={340}
          height={380}
          rx={20}
          fill="none"
          stroke={colors.violet}
          strokeWidth={6}
        />
        <Caption x={0} y={-212} size={28} color={colors.violet} mono>
          requests
        </Caption>
      </Appear>
      <Appear x={1580} y={820} amount={bundle}>
        <rect x={-150} y={-46} width={300} height={92} rx={18} fill={colors.violet} />
        <Caption x={0} y={12} size={38} color="white">
          Claude
        </Caption>
      </Appear>
      <g opacity={bundle}>
        <path d="M 1580 680 V 760" stroke={colors.violet} strokeWidth={6} strokeLinecap="round" />
        <path
          d="M 1564 746 L 1580 764 L 1596 746"
          fill="none"
          stroke={colors.violet}
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </Stage>
  );
}
