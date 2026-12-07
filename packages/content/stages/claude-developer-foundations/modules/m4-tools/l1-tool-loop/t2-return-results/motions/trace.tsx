// 文と動きの対応 (左にコード、右に会話の 2 つの発言)
// 0 「結果は、user の発言として返します。」2 行目を明るくし "user" に青の下線。Claude の発言の札 (紫) の下に、アプリの発言の札 (青、点線) が出る。
// (用語「tool_result」の文は共通処理が重ねて出す。札の 1 行目に tool_result を出して保つ。以降の番号は beats の添字)
// 1 「tool_use_id には、呼び出しの id を書きます。」5 行目にピンクの下線。上の札の id から下の札の tool_use_id へ矢印。
// 2 「id が同じなので、どの呼び出しの結果か分かります。」2 つの id の行をピンクの枠で囲む。
// 3 「content には、アプリが実行した結果を入れます。」6 行目。札に content の行。
// 4 「結果の発言は、tool_use の発言のすぐあとに置きます。」2 つの札をまとめてピンクの枠で囲む。
// 5 「このリクエストを送ると、Claude は結果を読んで答えを続けます。」下の札から Claude へ矢印。答えの札が出る。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Chip, colors, Slip } from "./lib/parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "{",
  '  role: "user",',
  "  content: [{",
  '    type: "tool_result",',
  '    tool_use_id: "toolu_01A09q90qw90lq917835lq9",',
  '    content: "出荷済み",',
  "  }],",
  "}",
];

export default function Trace({ beats }: MotionProps) {
  const at = useBeats(beats, [3.0, 3.2, 3.6, 3.4, 3.4, 4.0]);
  const time = useSeconds();
  const both = progress(at(4), 0.2, 0.4);
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={300}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [4] },
          { at: beats[2].start, lines: [4] },
          { at: beats[3].start, lines: [5] },
          { at: beats[4].start, lines: [0, 1, 2, 3, 4, 5, 6, 7] },
        ]}
        underlines={[
          { line: 1, text: '"user"', color: colors.app, from: beats[0].start },
          { line: 4, text: "tool_use_id", color: colors.accent, from: beats[1].start },
        ]}
      />
      <Slip
        x={1480}
        y={190}
        width={680}
        title="Claude の発言 (assistant)"
        titleColor={colors.claude}
        border={colors.claude}
        fontSize={30}
        rows={[{ text: "tool_use" }, { text: "id  toolu_01A0…", color: colors.accent }]}
        frame={progress(at(2), 0.2, 0.3) * (1 - both)}
      />
      <Slip
        x={1480}
        y={500}
        width={680}
        title="アプリの発言 (user)"
        titleColor={colors.app}
        border={colors.app}
        fontSize={30}
        amount={progress(at(0), 0.4, 0.5)}
        dashed={at(1) < 0.1}
        rows={[
          { text: "tool_result", opacity: progress(at(0), 1.6, 0.4) },
          {
            text: "tool_use_id  toolu_01A0…",
            color: colors.accent,
            opacity: progress(at(1), 0.5, 0.4),
          },
          { text: "content  出荷済み", opacity: progress(at(3), 0.2, 0.4) },
        ]}
        frame={Math.max(progress(at(2), 0.2, 0.3) * (1 - both), 0)}
      />
      <Arrow
        from={{ x: 1830, y: 350 }}
        to={{ x: 1830, y: 640 }}
        color={colors.accent}
        draw={progress(at(1), 1.2, 0.6)}
      />
      <g opacity={both}>
        <rect
          x={1120}
          y={150}
          width={720}
          height={620}
          rx={30}
          fill="none"
          stroke={colors.accent}
          strokeWidth={5}
          strokeDasharray="4 12"
        />
      </g>
      <Chip
        x={1330}
        y={880}
        text="Claude"
        color={colors.claude}
        solid
        font={34}
        amount={progress(at(5), 0, 0.4)}
      />
      <Arrow
        from={{ x: 1480, y: 770 }}
        to={{ x: 1360, y: 845 }}
        color={colors.ink}
        draw={progress(at(5), 0.4, 0.5)}
      />
      <Slip
        x={1670}
        y={850}
        width={300}
        rows={[{ text: "出荷済みです", weight: 600 }]}
        fontSize={30}
        border={colors.claude}
        amount={progress(at(5), 1.6, 0.4)}
      />
    </Stage>
  );
}
