// 文と動きの対応 (左にフックのスクリプト、右にスクリプトの終わり方)
// 0 「.env なら、理由を標準エラーに書きます。」2〜3 行目を明るくし、右の枠に理由の札「Blocked: .env」。
// 1 「終了コード 2 で終わると、ツールの呼び出しは止まります。」4 行目を明るくし、赤の札「exit 2」と「呼び出しが止まる」。
// 2 「書いた理由は、Claude に返ります。」理由の札から exit 2 の下へ、「理由が Claude に返る」をピンクの枠で囲む。
// 3 「それ以外は、終了コード 0 で終わり、通常の確認に進みます。」6 行目を明るくし、灰色の札「exit 0」と「反対しない。通常の確認へ」。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { SCRIPT, SCRIPT_CAPTION } from "./lib/code";
import { colors, Focus, MONO, Panel, Tag } from "./lib/parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

export default function ScriptOut({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [2.4, 3.2, 2, 3.4]);
  return (
    <Stage>
      <text x={40} y={318} fontSize={28} fill={colors.ink} fontFamily={MONO}>
        {SCRIPT_CAPTION}
      </text>
      <CodePane
        lines={SCRIPT}
        x={40}
        y={340}
        width={976}
        fontSize={34}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1, 2] },
          { at: beats[1].start, lines: [3] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [5] },
        ]}
      />
      <Panel
        x={1090}
        y={230}
        w={770}
        h={700}
        title="スクリプトの終わり方"
        amount={progress(at(0), 0, 0.5)}
      >
        <Tag
          text="Blocked: .env"
          mono
          font={30}
          x={1475}
          y={360}
          amount={progress(at(0), 0.3, 0.4)}
        />
        <Tag
          text="exit 2"
          mono
          fill={colors.deny}
          color="white"
          stroke={colors.deny}
          font={32}
          x={1260}
          y={510}
          amount={progress(at(1), 0.1, 0.4)}
        />
        <text
          x={1400}
          y={522}
          fontSize={32}
          fontWeight={600}
          fill={colors.deny}
          opacity={progress(at(1), 0.3, 0.4)}
        >
          呼び出しが止まる
        </text>
        <text x={1400} y={610} fontSize={30} fill={colors.ink} opacity={progress(at(2), 0.1, 0.4)}>
          理由が Claude に返る
        </text>
        <Focus
          x={1385}
          y={575}
          width={430}
          height={56}
          amount={progress(at(2), 0.3, 0.3) * (1 - progress(at(3), 0, 0.3))}
          radius={10}
        />
        <Tag
          text="exit 0"
          mono
          fill="#5C5C66"
          color="white"
          stroke="#5C5C66"
          font={32}
          x={1260}
          y={780}
          amount={progress(at(3), 0.1, 0.4)}
        />
        <text x={1400} y={792} fontSize={30} fill={colors.ink} opacity={progress(at(3), 0.3, 0.4)}>
          反対しない。通常の確認へ
        </text>
      </Panel>
    </Stage>
  );
}
