// 文と動きの対応 (左に 2 つの設定ファイル、右に判定の 3 つの段)
// 0 「許可を足しても、拒否の例外にはできません。」拒否の段をピンクの枠で囲む。
// 1 「そこで、共有の拒否を、本番の公開だけに絞り直します。」共有の設定の 3 行目を書き換え、拒否の段のルールも替わる。
// 2 「試験用の公開は、拒否に一致しなくなります。」命令の札が出る。拒否の段が薄くなる。
// 3 「確認のルールもないので、許可まで進み、実行されます。」印が許可の段まで下り、緑の ✓ になる。
import { Panes, A_FIXED } from "./lib/panes";
import { CommandTag, Gates, gateY, Token } from "./lib/gates";
import { colors, Tag } from "./lib/parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";
import type { MotionProps } from "../../../../../../../remotion/motions";

export default function Fix({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [1.8, 3, 2.2, 3.2]);
  const swap = progress(at(1), 0.2, 0.5);
  const focus0 = progress(at(0), 0.1, 0.3) * (1 - progress(at(1), 0, 0.3));
  const move = progress(at(3), 0.1, 1.2);
  const ok = progress(at(3), 1.3, 0.3);
  return (
    <Stage>
      <Panes
        time={time}
        litA={[
          { at: 0, lines: [] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [] },
        ]}
        litB={[{ at: 0, lines: [] }]}
        swapsA={[{ line: 2, to: A_FIXED, at: beats[1].start + 0.2 }]}
        underlinesA={[
          {
            line: 2,
            text: "publish-prod",
            color: colors.deny,
            from: beats[1].start + 0.4,
            to: beats[2].start,
          },
        ]}
      />
      <Gates
        rules={["Bash(npm run publish-*)", "", "Bash(npm run publish-preview)"]}
        swapTo={["Bash(npm run publish-prod)", "", "Bash(npm run publish-preview)"]}
        swap={swap}
        focus={[focus0, 0, 0]}
        dim={[progress(at(2), 0.2, 0.3), 0, 0]}
        link={1}
      />
      <CommandTag text="npm run publish-preview" amount={progress(at(2), 0, 0.5)} />
      {at(3) > 0 ? (
        <Token y={100 + (gateY(2) - 100) * move} state={ok > 0.5 ? "ok" : "run"} />
      ) : null}
      <Tag
        text="確認なしで実行される"
        fill={colors.allow}
        color="white"
        stroke={colors.allow}
        x={1500}
        y={900}
        amount={ok}
      />
    </Stage>
  );
}
