// 文と動きの対応 (左にツールの定義、右に症状の札)
// (用語「ツールの誤用」の文は共通処理が重ねて出す。番号は beats の添字)
// 0 「違うツールが呼ばれるときは、description を見直します。」3 行目を明るくする。1 枚目の札が出てピンクの枠で囲まれる。
// 1 「一度も呼ばれないときは、name の重なりを確かめます。」2 行目。2 枚目の札が出る。
// 2 「定義にない項目が付くときは、strict を付けます。」9 行目。3 枚目の札が出る。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { defCode, SymptomCard } from "./lib/def";
import { colors } from "./lib/parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

export default function MapScene({ beats }: MotionProps) {
  const at = useBeats(beats, [4.0, 3.8, 3.4]);
  const time = useSeconds();
  return (
    <Stage>
      <CodePane
        lines={defCode}
        x={24}
        y={290}
        width={1000}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [2] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [8] },
        ]}
        underlines={[
          { line: 2, text: "description", color: colors.app, from: beats[0].start },
          { line: 1, text: "name", color: colors.app, from: beats[1].start },
        ]}
      />
      <SymptomCard
        x={1480}
        y={190}
        symptom="違うツールが呼ばれる"
        place="description"
        amount={progress(at(0), 0.2, 0.4)}
        frame={progress(at(0), 0.5, 0.3) * (1 - progress(at(1), 0, 0.3))}
      />
      <SymptomCard
        x={1480}
        y={430}
        symptom="一度も呼ばれない"
        place="name の重なり"
        amount={progress(at(1), 0.2, 0.4)}
        frame={progress(at(1), 0.5, 0.3) * (1 - progress(at(2), 0, 0.3))}
      />
      <SymptomCard
        x={1480}
        y={670}
        symptom="定義にない項目が付く"
        place="strict"
        amount={progress(at(2), 0.2, 0.4)}
        frame={progress(at(2), 0.5, 0.3)}
      />
    </Stage>
  );
}
