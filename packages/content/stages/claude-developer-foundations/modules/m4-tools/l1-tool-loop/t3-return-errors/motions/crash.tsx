// 文と動きの対応 (左にコード、右に流れの図)
// 0 「いまのコードは、実行した結果を、そのまま content に入れます。」5 行目を明るくする。上の関数の箱から tool_result の札へ矢印。
// 1 「注文が見つからないと、getOrderStatus は例外を投げます。」5 行目に赤の下線。関数の箱が赤くなり、矢印に✕と「例外」の札。
// 2 「例外は、アプリの外へ飛び出して、処理が止まります。」右へ赤い矢印、「処理が止まる」の札。tool_result の札が点線になる。
// 3 「tool_result は作られず、Claude は待ったままです。」点線の札に「作られない」。Claude の札 (紫) が出る。
// 4 「利用者の画面には、何も返りません。」点線の空の画面の箱が出る。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { FnBox, ScreenBox } from "./lib/chain";
import { Arrow, Chip, colors, Cross, Slip } from "./lib/parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

const before = [
  "const result = {",
  '  type: "tool_result",',
  "  tool_use_id: block.id,",
  "};",
  "result.content = await getOrderStatus(block.input);",
];

export default function Crash({ beats }: MotionProps) {
  const at = useBeats(beats, [3.8, 3.6, 3.6, 3.6, 2.2]);
  const time = useSeconds();
  const gone = progress(at(2), 0.8, 0.4);
  return (
    <Stage>
      <CodePane
        lines={before}
        x={24}
        y={340}
        width={1000}
        fontSize={28}
        time={time}
        lit={[
          { at: beats[0].start, lines: [4] },
          { at: beats[1].start, lines: [4] },
          { at: beats[2].start, lines: [4] },
          { at: beats[3].start, lines: [0, 1, 2, 3] },
          { at: beats[4].start, lines: [0, 1, 2, 3, 4] },
        ]}
        underlines={[
          { line: 4, text: "getOrderStatus", color: colors.error, from: beats[1].start },
        ]}
      />
      <FnBox x={1460} y={250} amount={progress(at(0), 0, 0.4)} fail={progress(at(1), 0.2, 0.3)} />
      <Arrow
        from={{ x: 1460, y: 310 }}
        to={{ x: 1460, y: 420 }}
        color={colors.ink}
        draw={progress(at(0), 0.6, 0.5)}
      />
      <Cross x={1460} y={365} amount={progress(at(1), 0.8, 0.3)} size={30} />
      <Chip
        x={1760}
        y={370}
        text="例外"
        color={colors.error}
        solid
        amount={progress(at(1), 1.0, 0.4)}
      />
      <Slip
        x={1460}
        y={500}
        width={560}
        title="tool_result"
        rows={[{ text: "content  …", opacity: 1 - gone * 0.6 }]}
        fontSize={30}
        border={gone > 0.5 ? colors.gray : colors.app}
        dashed={gone > 0.5}
        amount={progress(at(0), 0.8, 0.4)}
      />
      <Arrow
        from={{ x: 1760, y: 250 }}
        to={{ x: 1760, y: 120 }}
        color={colors.error}
        draw={progress(at(2), 0.2, 0.5)}
      />
      <Chip
        x={1760}
        y={90}
        text="処理が止まる"
        color={colors.error}
        solid
        amount={progress(at(2), 0.6, 0.4)}
      />
      <Chip
        x={1460}
        y={690}
        text="作られない"
        color={colors.error}
        amount={progress(at(3), 0.2, 0.4)}
      />
      <Chip
        x={1280}
        y={830}
        text="Claude は待つ"
        color={colors.claude}
        solid
        amount={progress(at(3), 0.8, 0.4)}
      />
      <ScreenBox x={1700} y={830} amount={progress(at(4), 0, 0.4)} dashed width={340} />
    </Stage>
  );
}
