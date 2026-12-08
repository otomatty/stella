// 文と動きの対応 (左にコード、右に日付の線。1 文で動かすのは 1 か所)
// 0 「予告が届いた日に、このモデルは非推奨になりました。」model の行を明るくし、ID に青の下線。右に 11 月 23 日の印と「非推奨」。
// 1 「非推奨の間は、まだ動きます。」2 つの印の間に緑の線が引かれ、緑の線をピンクの枠で囲む。
// 2 「廃止の日は、2027年1月22日です。」1 月 22 日の印と「廃止」の札。
// (term) 「この日、モデルは廃止され、使えなくなります。」(部品の beats には入らない) 2 の文の終わりから、印の右に赤い線。
// 3 「設定の ID は、別のモデルへ自動では替わりません。」青い ID の札 → ✕ → 紫の点線の「次のモデル」。
// 4 「廃止後にこの ID で呼ぶと、リクエストは失敗します。」札が消え、「廃止後の呼び出し」の枠に赤い「失敗」。
// 5 「Claude API では、404 の not_found_error が返ります。」「失敗」が「404」と「not_found_error」に替わる。
import { GREEN, RED } from "../../../../../../../remotion/lib/kit";
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, colors, Cross, Focus, IdChip, Label, OLD_ID } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { useSeconds } from "./lib/time";

const LINES = [
  "// 注文サポートの設定",
  "export const SUPPORT = {",
  `  model: "${OLD_ID}",`,
  "  max_tokens: 1024,",
  "};",
];
const AXIS_Y = 420;
const M1 = 1060;
const M2 = 1700;

function Marker({
  x,
  amount,
  title,
  date,
}: {
  x: number;
  amount: number;
  title: string;
  date: string;
}) {
  return (
    <g opacity={amount}>
      <circle cx={x} cy={AXIS_Y} r={18} fill="white" stroke={colors.ink} strokeWidth={6} />
      <Label x={x} y={AXIS_Y - 52} size={36} weight={700} anchor="middle">
        {title}
      </Label>
      <Label x={x} y={AXIS_Y + 80} size={30} fill={colors.mute} anchor="middle">
        {date}
      </Label>
    </g>
  );
}

export default function States({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const first = progress(at(0), 0.1, 0.5);
  const bar = progress(at(1), 0.1, 0.6);
  const second = progress(at(2), 0.1, 0.5);
  const retiredDelay = beats[2].end - beats[2].start + 0.3;
  const retired = progress(at(2), retiredDelay, 0.6);
  const pinned = progress(at(3), 0, 0.5);
  const failed = progress(at(4), 0.2, 0.5);
  const code = progress(at(5), 0.1, 0.5);
  const panelA = pinned * (1 - progress(at(4), 0, 0.3));
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={250}
        width={820}
        fontSize={34}
        time={time}
        lit={[{ at: beats[0].start, lines: [2] }]}
        underlines={[{ line: 2, text: OLD_ID, color: colors.old, from: beats[0].start }]}
      />
      <line
        x1={960}
        y1={AXIS_Y}
        x2={1860}
        y2={AXIS_Y}
        stroke={colors.gray}
        strokeWidth={8}
        strokeLinecap="round"
      />
      <rect x={M1} y={AXIS_Y - 11} width={(M2 - M1) * bar} height={22} fill={GREEN} />
      <rect x={M2} y={AXIS_Y - 11} width={(1860 - M2) * retired} height={22} fill={RED} />
      <Marker x={M1} amount={first} title="非推奨" date="2026年11月23日" />
      <Marker x={M2} amount={second} title="廃止" date="2027年1月22日" />
      <Label
        x={1380}
        y={AXIS_Y + 80}
        size={30}
        fill={GREEN}
        weight={600}
        anchor="middle"
        opacity={bar}
      >
        まだ動く
      </Label>
      <Focus
        x={930}
        y={325}
        width={260}
        height={195}
        amount={first * (1 - progress(at(1), 0, 0.3))}
      />
      <Focus
        x={1050}
        y={399}
        width={660}
        height={44}
        amount={bar * (1 - progress(at(2), 0, 0.3))}
      />
      <Focus
        x={1580}
        y={325}
        width={260}
        height={195}
        amount={second * (1 - progress(at(3), 0, 0.3))}
      />

      <g opacity={panelA}>
        <Label x={942} y={690} size={28} fill={colors.mute}>
          設定の ID
        </Label>
        <IdChip text={OLD_ID} x={1180} y={760} fill={colors.old} font={30} />
        <path
          d="M 1436 760 H 1462 M 1528 760 H 1556"
          stroke={colors.next}
          strokeWidth={5}
          strokeLinecap="round"
          strokeDasharray="10 8"
        />
        <path
          d="M 1542 744 L 1560 760 L 1542 776"
          fill="none"
          stroke={colors.next}
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Cross x={1495} y={760} amount={pinned} />
        <rect
          x={1580}
          y={728}
          width={250}
          height={64}
          rx={12}
          fill="white"
          stroke={colors.next}
          strokeWidth={4}
          strokeDasharray="12 8"
        />
        <text
          x={1705}
          y={770}
          textAnchor="middle"
          fontSize={30}
          fontWeight={600}
          fill={colors.next}
        >
          次のモデル
        </text>
      </g>
      <Card x={960} y={620} w={880} h={270} amount={failed}>
        <Label x={1000} y={680} fill={colors.mute}>
          廃止後の呼び出し
        </Label>
      </Card>
      <Appear x={1400} y={800} amount={failed} opacity={1 - code}>
        <text textAnchor="middle" fontSize={76} fontWeight={700} fill={RED}>
          失敗
        </text>
      </Appear>
      <Appear x={1400} y={770} amount={code}>
        <text
          textAnchor="middle"
          fontFamily='"JetBrains Mono", monospace'
          fontSize={88}
          fontWeight={700}
          fill={RED}
        >
          404
        </text>
      </Appear>
      <Appear x={1400} y={845} amount={code}>
        <text
          textAnchor="middle"
          fontFamily='"JetBrains Mono", monospace'
          fontSize={44}
          fontWeight={600}
          fill={RED}
        >
          not_found_error
        </text>
      </Appear>
    </Stage>
  );
}
