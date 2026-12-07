// 文と動きの対応 (左にコード、右に tools の有無で分かれる結果)
// 0 「続きのリクエストにも、最初と同じ tools を付けます。」コードの 1〜2 行目と 5 行目を明るくし、tools に青の下線。
// 1 「途中の応答は、まだ動いていない検索の呼び出しで終わることがあります。」右に「呼び出しだけ残る」札。
// 2 「その検索の定義が無いと、API は検証エラーを返します。」「tools なし」から「検証エラー」へ矢印と赤い✕。
// 3 「ですから、tools は毎回、同じ内容で送ります。」「同じ tools」から「続きの応答」へ矢印と緑の○。
import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, colors, Cross, Pill, PANE, Ring } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

const code = [
  'tools = [{"type": "web_search_20250305",',
  '          "name": "web_search"}]',
  "",
  "continuation = client.messages.create(",
  "    messages=messages,",
  "    tools=tools,",
  ")",
];

export default function ToolsNeeded({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 4.6, 3.6, 3.2]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <CodePane
        lines={code}
        {...PANE}
        fontSize={32}
        y={300}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1, 5] },
          { at: beats[3].start, lines: [0, 1, 5] },
        ]}
        underlines={[
          { line: 5, text: "tools", color: colors.user, from: beats[0].start },
          { line: 0, text: "tools", color: colors.user, from: beats[0].start },
        ]}
      />
      <Pill
        x={1430}
        y={330}
        text="呼び出しだけ残る"
        color={colors.assistant}
        font={32}
        amount={progress(at(1), 0.3, 0.5)}
      />
      <Pill
        x={1240}
        y={500}
        text="tools なし"
        color={colors.gray}
        font={32}
        amount={progress(at(2), 0.2, 0.4)}
      />
      <Arrow
        from={{ x: 1380, y: 500 }}
        to={{ x: 1500, y: 500 }}
        color={colors.error}
        draw={progress(at(2), 0.8, 0.5)}
      />
      <Pill
        x={1690}
        y={500}
        text="検証エラー"
        color={colors.error}
        font={32}
        amount={progress(at(2), 1.2, 0.4)}
      />
      <Cross x={1690} y={580} size={22} amount={progress(at(2), 1.8, 0.4)} />
      <Pill
        x={1240}
        y={720}
        text="同じ tools"
        color={colors.user}
        solid
        font={32}
        amount={progress(at(3), 0.2, 0.4)}
      />
      <Arrow
        from={{ x: 1380, y: 720 }}
        to={{ x: 1500, y: 720 }}
        color={colors.ok}
        draw={progress(at(3), 0.8, 0.5)}
      />
      <Pill
        x={1690}
        y={720}
        text="続きの応答"
        color={colors.assistant}
        solid
        font={32}
        amount={progress(at(3), 1.2, 0.4)}
      />
      <Ring x={1690} y={800} amount={progress(at(3), 1.8, 0.4)} />
    </Stage>
  );
}
