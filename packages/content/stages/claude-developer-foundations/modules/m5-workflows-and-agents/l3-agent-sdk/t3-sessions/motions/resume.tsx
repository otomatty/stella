// 文と動きの対応 (左にコード、右にセッションと変数)
// 0 「続きの依頼にも、query を呼びます。」1・2 行目を明るくする。右にセッション (履歴の札 3 枚と ID の札 s42) が出る。
// 1 「options の resume に、控えた ID を渡します。」3 行目を明るくし resume に青の下線。右に変数の札 sessionId (s42) が出て、枠へ矢印。
// (用語「resume」の文は共通処理が重ねて出す。以降の番号は beats の添字)
// 2 「SDK は、その ID のセッションの履歴を読み込みます。」枠がピンクの破線で光る。
// 3 「配送業者を調べた会話が、そのまま残っています。」3 枚目の札「結果: 配送業者は分かった」をピンクの枠で囲む。
// 4 「続きの依頼は、その履歴の後ろに足されます。」上に新しい札「依頼: 配達拠点だけ確かめて」が出て、4 枚目の位置へ下りる。2 行目を明るくする。
// 5 「回数の上限で止まったなら、上限も上げて再開します。」3 行目を明るくし maxTurns に橙の下線。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Line, MONO } from "./lib/parts";
import { SessionFrame, SLOT_Y, StackCard, stackTexts } from "./lib/session";
import { Appear, flight, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "for await (const message of query({",
  '  prompt: "配達拠点だけ確かめて",',
  "  options: { resume: sessionId, maxTurns: 40 },",
  "})) {",
  "  show(message);",
  "}",
];

export default function Resume({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.0, 3.8, 4.0, 3.6, 3.8, 4.2]);
  const drop = flight({ x: 1300, y: 300 }, { x: 1300, y: SLOT_Y[3] }, progress(at(4), 0.5, 1.2), 0);
  const glow = progress(at(2), 0, 0.3) * (1 - progress(at(3), 0, 0.3));
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={330}
        width={1000}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [2] },
          { at: beats[4].start, lines: [1] },
          { at: beats[5].start, lines: [2] },
        ]}
        underlines={[
          { line: 2, text: "resume", color: colors.app, from: beats[1].start },
          { line: 2, text: "maxTurns", color: colors.sdk, from: beats[5].start },
        ]}
      />
      <SessionFrame
        amount={progress(at(0), 0.4, 0.3)}
        tag={progress(at(0), 0.6, 0.4)}
        glow={glow}
      />
      {stackTexts.map((text, i) => (
        <StackCard
          key={text}
          x={1300}
          y={SLOT_Y[i]}
          text={text}
          amount={progress(at(0), 0.4 + i * 0.3, 0.4)}
          frame={i === 2 ? progress(at(3), 0.2, 0.3) * (1 - progress(at(4), 0, 0.2)) : 0}
        />
      ))}
      <Appear x={drop.x} y={drop.y} amount={progress(at(4), 0, 0.4)}>
        <rect
          x={-180}
          y={-30}
          width={360}
          height={60}
          rx={12}
          fill="white"
          stroke={colors.accent}
          strokeWidth={4}
        />
        <text y={9} textAnchor="middle" fontSize={24} fontWeight={600} fill={colors.ink}>
          依頼: 配達拠点だけ確かめて
        </text>
      </Appear>
      <Line
        from={{ x: 1590, y: 735 }}
        to={{ x: 1525, y: 735 }}
        color={colors.app}
        draw={progress(at(1), 0.5, 0.5)}
      />
      <Appear x={1740} y={735} amount={progress(at(1), 0.2, 0.4)}>
        <rect
          x={-150}
          y={-44}
          width={300}
          height={88}
          rx={14}
          fill="white"
          stroke={colors.app}
          strokeWidth={4}
        />
        <text
          y={-6}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={26}
          fontWeight={700}
          fill={colors.ink}
        >
          sessionId
        </text>
        <text
          y={30}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={26}
          fontWeight={600}
          fill={colors.app}
        >
          s42
        </text>
      </Appear>
    </Stage>
  );
}
