// 文と動きの対応 (左にコード、右に図。コードは 6 行を書き換えずに順に明るくする)
// 0 「会話の履歴を、そのまま送ります。」4 行目 messages=history を明るくする。履歴の枠に札が 4 つ出る。
// 1 「そのとき、compaction を指定します。」5 行目を明るくし、矢印の上に紫の compaction の札。
// 2 「ベータの機能なので、ベータヘッダーも付けます。」2 行目を明るくする。
// 3 「API は、返事を書かずに、要約だけを返します。」右に応答の枠。紫の compaction の札。矢印が伸びる。
// (term の文「古いやり取りを要約に置き換えることを、圧縮と呼びます。」は部品の beats に入らない。3 の文の終わりから札を囲む)
// 4 「止まった理由は、compaction です。」応答の枠に stop_reason と青の値の札。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Summary, Turn } from "./lib/hist";
import { Arrow, Blk, colors, MONO, progress, Stage, useBeats, useSeconds, Win } from "./lib/kit";

const LINES = [
  "response = client.beta.messages.create(",
  '    betas=["compact-2026-09-04"],',
  "    max_tokens=4096,",
  "    messages=history,",
  '    compaction={"type": "summarize"},',
  ")",
];

export default function Request({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const hist = (i: number) => progress(at(0), 0.1 + i * 0.12, 0.35);
  const tag = progress(at(1), 0, 0.4);
  const reply = progress(at(3), 0, 0.5);
  const block = progress(at(3), 0.2, 0.4);
  const named = progress(at(3), 0.9, 0.3) * (1 - progress(at(4), 0, 0.3));
  const reason = progress(at(4), 0, 0.4);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={300}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [3] },
          { at: beats[1].start, lines: [4] },
          { at: beats[2].start, lines: [1] },
          { at: beats[3].start, lines: [] },
        ]}
        underlines={[
          {
            line: 3,
            text: "history",
            color: colors.mute,
            from: beats[0].start,
            to: beats[1].start,
          },
          {
            line: 4,
            text: "compaction",
            color: colors.violet,
            from: beats[1].start,
            to: beats[2].start,
          },
        ]}
      />
      <Win x={1060} y={150} w={300} h={500} title="会話の履歴" amount={progress(at(0), 0, 0.3)}>
        {[0, 1, 2, 3].map((i) => (
          <Turn key={i} index={i} x={1080} y={175 + i * 92} w={260} amount={hist(i)} />
        ))}
      </Win>
      <Arrow from={{ x: 1370, y: 400 }} to={{ x: 1590, y: 400 }} amount={reply} />
      <Blk
        x={1375}
        y={300}
        w={210}
        h={56}
        lines={["compaction"]}
        mono
        font={24}
        fill="white"
        ink={colors.violet}
        stroke={colors.violet}
        amount={tag}
      />
      <Win x={1600} y={150} w={280} h={500} title="応答" amount={reply}>
        <Summary x={1620} y={185} w={240} h={110} amount={block} focus={named} />
        <text
          x={1620}
          y={370}
          fontFamily={MONO}
          fontSize={26}
          fontWeight={600}
          fill={colors.blue}
          opacity={reason}
        >
          stop_reason
        </text>
        <Blk
          x={1620}
          y={390}
          w={240}
          h={80}
          lines={["compaction"]}
          mono
          fill={colors.blue}
          ink="white"
          amount={reason}
        />
      </Win>
    </Stage>
  );
}
