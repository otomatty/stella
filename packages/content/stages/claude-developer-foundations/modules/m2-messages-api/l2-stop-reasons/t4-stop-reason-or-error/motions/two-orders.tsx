// 文と動きの対応 (場面 → やりたいこと → 問い。1 つのイラスト)
// 0 「運用ログに、返事がうまく出なかった問い合わせが 2 件あります。」2 台のスマホ (R17・R24) と利用者の吹き出し。
// 1 「注文 R17 は、返事が文の途中で終わっています。」R17 に途中までの返事と切れ目の線。
// 2 「注文 R24 は、返事がまったく届いていません。」R24 に空の吹き出し (点線)。
// 3 「どちらも、返事がきちんと出るようにしたいと思います。」薄い色で、出てほしい返事 (R17 は続き、R24 は全文)。
// 4 「直し方は、記録のどこを見れば分かるでしょうか。」2 台の上に疑問の印。
//
// 主な矩形 [x, y, 幅, 高さ]: R17 のスマホ [320,150,480,700]、R24 のスマホ [1120,150,480,700]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, MONO, textWidth } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const FONT = 30;
const L1 = "返品は、注文履歴の";
const L2 = "画面から申し込めます。";

function Phone({
  cx,
  label,
  show,
  user,
  reply,
  ghost,
  pulse,
  cut,
  marker,
  empty,
  question,
}: {
  cx: number;
  label: string;
  show: number;
  user: number;
  reply: number;
  ghost: number;
  pulse: number;
  cut: boolean;
  marker: number;
  empty: boolean;
  question: number;
}) {
  const left = cx - 240;
  const bubbleX = cx - 204;
  const end = bubbleX + 28 + textWidth(L1, FONT) + 8;
  return (
    <g>
      <Appear x={cx} y={500} amount={show}>
        <g transform={`translate(${-cx} -500)`}>
          <rect x={left} y={150} width={480} height={700} rx={44} fill="#1A1A1E" />
          <rect x={left + 16} y={180} width={448} height={640} rx={28} fill="white" />
          <text x={cx} y={228} textAnchor="middle" fontSize={26} fontWeight={600} fill={colors.ink}>
            注文サポート
          </text>
        </g>
      </Appear>
      <Appear x={cx + 20} y={300} amount={user}>
        <rect x={-150} y={-50} width={300} height={100} rx={18} fill={colors.status} />
        {["返品のしかたを", "教えてください"].map((line, row) => (
          <text
            key={line}
            y={row * 40 - 4}
            textAnchor="middle"
            fontSize={FONT}
            fontWeight={600}
            fill="white"
          >
            {line}
          </text>
        ))}
      </Appear>
      <Appear x={cx} y={450} amount={Math.max(reply, ghost)}>
        <g transform={`translate(${-cx} -450)`}>
          {empty ? (
            <rect
              x={bubbleX}
              y={375}
              width={400}
              height={150}
              rx={18}
              fill={colors.stop}
              fillOpacity={0.35 * ghost}
              stroke={colors.gray}
              strokeWidth={4}
              strokeDasharray="12 10"
              opacity={Math.max(reply, ghost)}
            />
          ) : (
            <rect x={bubbleX} y={375} width={400} height={150} rx={18} fill={colors.stop} />
          )}
          {!empty ? (
            <text
              x={bubbleX + 28}
              y={436}
              fontSize={FONT}
              fontWeight={600}
              fill="white"
              opacity={reply}
            >
              {L1}
            </text>
          ) : null}
          {empty ? (
            <text
              x={bubbleX + 28}
              y={436}
              fontSize={FONT}
              fontWeight={600}
              fill="white"
              opacity={ghost * 0.6}
            >
              {L1}
            </text>
          ) : null}
          <text
            x={bubbleX + 28}
            y={484}
            fontSize={FONT}
            fontWeight={600}
            fill="white"
            opacity={ghost * 0.6}
          >
            {L2}
          </text>
          {cut ? (
            <path
              d={`M ${end} 400 V 450`}
              stroke={colors.accent}
              strokeWidth={4}
              strokeDasharray="8 8"
              opacity={marker}
            />
          ) : null}
          <rect
            x={bubbleX - 8}
            y={367}
            width={416}
            height={166}
            rx={22}
            fill="none"
            stroke={colors.accent}
            strokeWidth={4}
            opacity={pulse}
          />
        </g>
      </Appear>
      <Appear x={cx} y={915} amount={show}>
        <text
          textAnchor="middle"
          fontSize={34}
          fontWeight={600}
          fill={colors.ink}
          fontFamily={MONO}
        >
          {label}
        </text>
      </Appear>
      <Appear x={cx} y={88} amount={question}>
        <circle r={44} fill={colors.accent} />
        <text y={18} textAnchor="middle" fontSize={56} fontWeight={700} fill="white">
          ?
        </text>
      </Appear>
    </g>
  );
}

export default function TwoOrders({ beats }: MotionProps) {
  const at = useBeats(beats, [2.2, 1.6, 1.4, 1.8, 1.2]);
  const pulse1 = progress(at(1), 0.4, 0.3) * (1 - progress(at(2), 0, 0.2));
  const pulse2 = progress(at(2), 0.4, 0.3) * (1 - progress(at(3), 0, 0.2));
  return (
    <Stage>
      <Phone
        cx={560}
        label="R17"
        show={progress(at(0), 0, 0.5)}
        user={progress(at(0), 0.5, 0.5)}
        reply={progress(at(1), 0, 0.5)}
        ghost={progress(at(3), 0, 0.6)}
        pulse={pulse1}
        cut
        marker={progress(at(1), 0.3, 0.4)}
        empty={false}
        question={progress(at(4), 0, 0.4)}
      />
      <Phone
        cx={1360}
        label="R24"
        show={progress(at(0), 0, 0.5)}
        user={progress(at(0), 0.5, 0.5)}
        reply={progress(at(2), 0, 0.5)}
        ghost={progress(at(3), 0, 0.6)}
        pulse={pulse2}
        cut={false}
        marker={0}
        empty
        question={progress(at(4), 0.1, 0.4)}
      />
    </Stage>
  );
}
