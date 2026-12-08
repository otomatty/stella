// 文と動きの対応 (左にコード、右に ResultMessage の札とセッション)
// 0 「依頼も、ツールの呼び出しも、結果も、履歴として保存されます。」2 行目を明るくする。枠の中に履歴の札 3 枚が順に出る。
// (用語「セッション」の文は共通処理が重ねて出す。以降の番号は beats の添字)
// 1 「セッションには、ID が付いています。」枠の見出し「セッション」と ID の札 s42 が出る。
// 2 「ID は、ResultMessage の session_id で分かります。」3 行目を明るくし、上に ResultMessage の札 (subtype と session_id) が出る。
// 3 「この ID を、変数 sessionId に控えます。」4 行目を明るくし session_id と sessionId に青の下線。札から右の変数の札へ矢印。
// 4 「回数の上限で止まった結果にも、session_id は入っています。」札の subtype の行をピンクの枠で囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";
import { Line, MONO, colors } from "./lib/parts";
import { SessionFrame, SLOT_Y, StackCard, stackTexts } from "./lib/session";

const code = [
  "let sessionId;",
  "for await (const message of query(first)) {",
  '  if (message.type === "result") {',
  "    sessionId = message.session_id;",
  "  }",
  "}",
];

export default function Capture({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [4.2, 3.0, 3.6, 3.4, 4.0]);
  const card = progress(at(2), 0.2, 0.4);
  const arrow = progress(at(3), 0.3, 0.5);
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={330}
        width={1000}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [3] },
          { at: beats[4].start, lines: [2, 3] },
        ]}
        underlines={[
          { line: 3, text: "sessionId", color: colors.app, from: beats[3].start },
          { line: 3, text: "session_id", color: colors.app, from: beats[3].start },
        ]}
      />
      <SessionFrame
        amount={progress(at(0), 0, 0.3)}
        labelAmount={progress(at(1), 0, 0.3)}
        tag={progress(at(1), 0.3, 0.4)}
      />
      {stackTexts.map((text, i) => (
        <StackCard
          key={text}
          x={1300}
          y={SLOT_Y[i]}
          text={text}
          amount={progress(at(0), 0.4 + i * 0.6, 0.4)}
        />
      ))}
      <Appear x={1450} y={340} amount={card}>
        <rect
          x={-360}
          y={-130}
          width={720}
          height={260}
          rx={18}
          fill="white"
          stroke={colors.ink}
          strokeWidth={5}
        />
        <text x={-330} y={-76} fontFamily={MONO} fontSize={30} fontWeight={700} fill={colors.ink}>
          ResultMessage
        </text>
        <text x={-330} y={-6} fontFamily={MONO} fontSize={28} fill="#8330C7">
          subtype:
        </text>
        <rect x={-150} y={-42} width={490} height={52} rx={12} fill="#8330C7" />
        <text
          x={95}
          y={-4}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={28}
          fontWeight={600}
          fill="white"
        >
          error_max_turns
        </text>
        <rect
          x={-156}
          y={-50}
          width={502}
          height={68}
          rx={16}
          fill="none"
          stroke={colors.accent}
          strokeWidth={5}
          opacity={progress(at(4), 0, 0.3)}
        />
        <text x={-330} y={84} fontFamily={MONO} fontSize={28} fill={colors.app}>
          session_id:
        </text>
        <rect x={-100} y={48} width={440} height={52} rx={12} fill={colors.app} />
        <text
          x={120}
          y={86}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={28}
          fontWeight={600}
          fill="white"
        >
          s42
        </text>
      </Appear>
      <Line from={{ x: 1760, y: 490 }} to={{ x: 1760, y: 680 }} color={colors.app} draw={arrow} />
      <Appear x={1700} y={740} amount={progress(at(3), 0.6, 0.4)}>
        <rect
          x={-165}
          y={-44}
          width={330}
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
