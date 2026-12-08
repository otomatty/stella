// 文と動きの対応 (左にコード、右にリクエスト → 結果の図。コードの枠は build と同じ)
// (「各リクエストには、custom_id を付けます。」は用語の文なので beats に入らない。場面の頭から 1 行目を明るくし、custom_id に青の下線)
// 0 「ticket-17 のように、問い合わせの番号から作ります。」リクエストのカードに青の札 ticket-17 が出る。
// 1 「結果にも、同じ custom_id が付いて返ります。」矢印と結果のカードが出て、同じ青の札が付く。
// 2 「だから、結果を元の問い合わせに結び付けられます。」結果の下に問い合わせの札が出て、青の矢印で結ばれる。
// 3 「custom_id は、束の中で重ならないようにします。」同じ札の 2 枚目のリクエストが出て、赤の✕が付く。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// リクエスト [1100,320,300,120]、結果 [1550,320,300,120]、問い合わせ [1530,680,260,90]、2 枚目 [1100,480,300,120]

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card } from "./lib/cards";
import { code, PANE } from "./lib/code";
import { Arrow, Caption, colors, Cross, Ticket } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

export default function CustomId({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.6, 3.2, 3.8, 3.6]);
  const tie = progress(at(2), 0.3, 0.6);
  return (
    <Stage>
      <CodePane
        {...PANE}
        lines={code}
        time={time}
        lit={[{ at: 0, lines: [1] }]}
        underlines={[{ line: 1, text: "custom_id", color: colors.blue, from: 0 }]}
      />
      <Card x={1250} y={340} title="リクエスト" tag="ticket-17" amount={1} />
      <Arrow x1={1420} x2={1550} y={340} amount={progress(at(1), 0, 0.4)} />
      <Card
        x={1700}
        y={340}
        title="結果"
        tag="ticket-17"
        band={colors.violet}
        amount={progress(at(1), 0.3, 0.4)}
        frame={tie}
      />
      <Appear x={1700} y={730} amount={progress(at(2), 0, 0.4)}>
        <Ticket label="ticket-17" color={colors.blue} width={260} height={90} font={30} />
        <Caption x={0} y={90} size={28}>
          元の問い合わせ
        </Caption>
      </Appear>
      <g opacity={tie}>
        <path d="M 1700 420 V 665" stroke={colors.blue} strokeWidth={6} strokeLinecap="round" />
        <path
          d="M 1684 650 L 1700 668 L 1716 650"
          fill="none"
          stroke={colors.blue}
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <Card x={1250} y={560} title="リクエスト" tag="ticket-17" amount={progress(at(3), 0, 0.4)} />
      <Cross x={1430} y={560} amount={progress(at(3), 0.5, 0.3)} size={22} />
    </Stage>
  );
}
