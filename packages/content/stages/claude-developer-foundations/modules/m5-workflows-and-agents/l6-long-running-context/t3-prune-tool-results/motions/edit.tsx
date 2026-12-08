// 文と動きの対応 (左にコード 4 行、右に枠。結果の札は 8 つ)
// 0 「枠には、検索の結果が、8 回ぶん積まれています。」枠に青の依頼と灰色の結果 8 つ。
// 1 「コンテキストの編集を、betas で有効にします。」1 行目を明るくする。
// 2 「外す対象は、clear_tool_uses で指定します。」2 行目を明るくし、type に下線。
// 3 「直近 3 回のツール使用は、keep で残します。」3 行目を明るくし、下の 3 つの結果を囲む。
// 4 「それより古い結果は、置き換えの印に変わります。」古い 5 つが点線の小さな札「外した」になり、枠が空く。
// 5 「枠の中は、依頼と、直近の結果だけになりました。」直近 3 つの囲みを外し、○。
// 6 「アプリが持つ元の履歴は、変わりません。」右に「アプリの履歴 / 結果 1〜8 そのまま」の札。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Blk, colors, Mark, Note, progress, Stage, useBeats, useSeconds, Win } from "./lib/kit";

const LINES = [
  'betas=["context-management-2025-06-27"],',
  'context_management={"edits": [{',
  '    "type": "clear_tool_uses_20250919",',
  '    "keep": {"type": "tool_uses", "value": 3},',
  "}]},",
];

export default function Edit({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const stack = (k: number) => progress(at(0), 0.1 + k * 0.1, 0.35);
  const keep = progress(at(3), 0.2, 0.4) * (1 - progress(at(5), 0, 0.3));
  const clear = progress(at(4), 0, 0.6);
  const done = progress(at(5), 0.2, 0.3);
  const app = progress(at(6), 0, 0.4);
  let y = 257;
  const rows = [1, 2, 3, 4, 5, 6, 7, 8].map((k) => {
    const old = k <= 5;
    const h = old ? 64 - 18 * clear : 64;
    const row = { k, old, h, y };
    y += h + 10;
    return row;
  });
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={300}
        width={976}
        time={time}
        fontSize={28}
        lit={[
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [1, 2] },
          { at: beats[3].start, lines: [3] },
          { at: beats[4].start, lines: [2, 3] },
        ]}
        underlines={[
          {
            line: 2,
            text: "clear_tool_uses_20250919",
            color: colors.mute,
            from: beats[2].start,
            to: beats[3].start,
          },
          { line: 3, text: "keep", color: colors.blue, from: beats[3].start, to: beats[4].start },
        ]}
      />
      <Win x={1080} y={150} w={520} h={760} title="コンテキスト">
        <Blk
          x={1100}
          y={175}
          w={480}
          h={70}
          lines={["依頼"]}
          fill={colors.blue}
          ink="white"
          amount={stack(0)}
        />
        {rows.map((r) => (
          <Blk
            key={r.k}
            x={1100}
            y={r.y}
            w={480}
            h={r.h}
            lines={[r.old && clear > 0.5 ? "外した" : `結果 ${r.k}`]}
            font={r.old && clear > 0.5 ? 22 : 28}
            fill={r.old && clear > 0.5 ? "white" : colors.gray}
            ink={r.old && clear > 0.5 ? colors.mute : colors.ink}
            stroke={r.old && clear > 0.5 ? colors.mute : undefined}
            dashed={r.old && clear > 0.5}
            amount={stack(r.k)}
            focus={r.old ? 0 : keep}
          />
        ))}
      </Win>
      <Mark kind="ok" x={1550} y={120} amount={done} />
      <Note
        x={1640}
        y={300}
        w={240}
        title="アプリの履歴"
        lines={["結果 1〜8", "そのまま"]}
        amount={app}
        font={26}
      />
    </Stage>
  );
}
