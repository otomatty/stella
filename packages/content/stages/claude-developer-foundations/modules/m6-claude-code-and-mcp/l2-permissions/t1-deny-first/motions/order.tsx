// 文と動きの対応 (tried の続き。コードは薄いまま、判定の順を示す)
// 0 「判定は、拒否、確認、許可の順に進みます。」3 つの段をつなぐ矢印が上から順に出る。
// 1 「最初に一致したところで、結果が決まります。」拒否の段をピンクの枠で囲む。
// 2 「ルールが細かいかどうかは、順番を変えません。」許可の段をピンクの枠で囲む (拒否の枠は外す)。
// 3 「設定ファイルが別でも、拒否はどこにあっても先に効きます。」共有の設定の 3 行目と個人の設定の 3 行目を明るくする。
import { Panes } from "./lib/panes";
import { Gates } from "./lib/gates";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";
import type { MotionProps } from "../../../../../../../remotion/motions";

export default function Order({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [2, 2.2, 2.4, 3]);
  const denyFocus = progress(at(1), 0.1, 0.3) * (1 - progress(at(2), 0, 0.3));
  const allowFocus = progress(at(2), 0.1, 0.3);
  return (
    <Stage>
      <Panes
        time={time}
        litA={[
          { at: 0, lines: [] },
          { at: beats[3].start, lines: [2] },
        ]}
        litB={[
          { at: 0, lines: [] },
          { at: beats[3].start, lines: [2] },
        ]}
      />
      <Gates
        rules={["Bash(npm run publish-*)", "", "Bash(npm run publish-preview)"]}
        focus={[denyFocus, 0, allowFocus]}
        link={progress(at(0), 0, 1.2)}
      />
    </Stage>
  );
}
