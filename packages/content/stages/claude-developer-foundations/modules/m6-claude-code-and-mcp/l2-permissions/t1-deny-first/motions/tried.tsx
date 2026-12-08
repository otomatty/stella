// 文と動きの対応 (左に 2 つの設定ファイル、右に判定の 3 つの段)
// 0 「共有の設定は、公開のコマンドを拒否しています。」共有の設定の 3 行目を明るくし deny に赤の下線。右に拒否の段が出る。
// 1 「自分の設定には、試験用の公開だけを許可する行を足しました。」個人の設定が出て 3 行目を明るくし allow に青の下線。確認の段と許可の段が出る。
// 2 「そのうえで、Claude Code に試験用の公開を頼みます。」コードは全行を薄くする。右上に命令の札。
// 3 「この命令は、拒否にも許可にも一致しています。」拒否の段と許可の段をピンクの枠で囲む。
// 4 「結果は、拒否です。」印が拒否の段まで下り、赤の ✕ になる。拒否の段だけが濃い。
import { colors } from "./lib/parts";
import { Panes } from "./lib/panes";
import { CommandTag, Gates, gateY, Token } from "./lib/gates";
import { Tag } from "./lib/parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";
import type { MotionProps } from "../../../../../../../remotion/motions";

export default function Tried({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [1.8, 2.8, 2.2, 2.6, 1.6]);
  const move = progress(at(4), 0.1, 0.8);
  const hit = progress(at(4), 0.9, 0.3);
  const both = progress(at(3), 0.1, 0.3) * (1 - progress(at(4), 0, 0.3));
  return (
    <Stage>
      <Panes
        time={time}
        a={progress(at(0), 0, 0.5)}
        b={progress(at(1), 0, 0.5)}
        litA={[
          { at: beats[0].start, lines: [2] },
          { at: beats[1].start, lines: [] },
        ]}
        litB={[
          { at: 0, lines: [] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [] },
        ]}
        underlinesA={[
          {
            line: 2,
            text: "Bash(npm run publish-*)",
            color: colors.deny,
            from: beats[0].start,
            to: beats[1].start,
          },
        ]}
        underlinesB={[
          {
            line: 2,
            text: "Bash(npm run publish-preview)",
            color: colors.allow,
            from: beats[1].start,
            to: beats[2].start,
          },
        ]}
      />
      <Gates
        rules={["Bash(npm run publish-*)", "", "Bash(npm run publish-preview)"]}
        amounts={[progress(at(0), 0.2, 0.4), progress(at(1), 0.2, 0.4), progress(at(1), 0.2, 0.4)]}
        focus={[both, 0, both]}
        dim={[0, progress(at(4), 0.5, 0.3), progress(at(4), 0.5, 0.3)]}
        link={progress(at(1), 0.5, 0.4)}
      />
      <CommandTag text="npm run publish-preview" amount={progress(at(2), 0, 0.5)} />
      {at(4) > 0 ? (
        <Token y={100 + (gateY(0) - 100) * move} state={hit > 0.5 ? "deny" : "run"} />
      ) : null}
      <Tag
        text="実行されない"
        fill={colors.deny}
        color="white"
        stroke={colors.deny}
        x={1500}
        y={900}
        amount={progress(at(4), 1, 0.4)}
      />
    </Stage>
  );
}
