// 文と動きの対応 (左に実行のコード、右に Claude の求める操作の流れ)
// 0 「まず、対話なしの指定だけで実行します。」コードの -p に青い下線。
// 1 「Claude は、テストの実行を求めます。」右上に Bash(npm test) の札。
// 2 「この操作は、承認が必要です。」札の下に「承認が必要」。
// 3 (term の文は部品の beats に入らない。overlay のあと次の文の頭で) 点線の人の影。
// 3 「承認されない操作は、拒否されます。」(1 秒後) 札に ✕、「拒否」の札。
// 4 「テストは動かず、要約も受け取れません。」点線の空の「テストの要約」。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Chip, Cross, Person, colors } from "./lib/parts";
import { progress, Stage, useBeats, useTime } from "./lib/shared";

export const lines = ['claude -p "テストを実行して要約してください"'];

export default function JustP({ beats }: MotionProps) {
  const at = useBeats(beats);
  const time = useTime();
  return (
    <Stage>
      <CodePane
        lines={lines}
        x={24}
        y={380}
        width={976}
        fontSize={38}
        time={time}
        underlines={[{ line: 0, text: "-p", color: colors.blue, from: beats[0].start }]}
      />
      <Chip
        x={1470}
        y={230}
        text="Bash(npm test)"
        mono
        color={colors.ink}
        font={38}
        amount={progress(at(1), 0, 0.4)}
      />
      <Arrow
        from={{ x: 1470, y: 290 }}
        to={{ x: 1470, y: 320 }}
        color={colors.amber}
        draw={progress(at(2), 0, 0.3)}
        width={6}
      />
      <Chip
        x={1470}
        y={370}
        text="承認が必要"
        color={colors.amber}
        solid
        font={36}
        amount={progress(at(2), 0.1, 0.4)}
      />
      <Person x={1470} y={770} label="承認する人" scale={0.8} amount={progress(at(3), 0, 0.5)} />
      <Cross x={1700} y={230} amount={progress(at(3), 1.1, 0.3)} />
      <Chip
        x={1470}
        y={490}
        text="拒否"
        color={colors.error}
        solid
        font={36}
        amount={progress(at(3), 1.2, 0.4)}
      />
      <Chip
        x={1470}
        y={610}
        text="テストの要約"
        color={colors.gray}
        dashed
        font={34}
        amount={progress(at(4), 0, 0.4)}
      />
    </Stage>
  );
}
