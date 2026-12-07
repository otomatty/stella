// 文と動きの対応 (左にコード、右に結果の札と Claude)
// 0 「まず、何が違っていたかを書きます。」3 行目を明るくする。札の 1 行目「違い」が出る。
// 1 「次に、正しい形を、例のように書きます。」2 行目。札の 2 行目「正しい形」が出る。
// 2 「最後に、次にすることを、Claude に伝えます。」4 行目。札の 3 行目「次の一手」が出る。
// 3 「この文を、content に入れて、is_error を付けます。」6・7 行目。札の見出しが tool_result になる。
// 4 「Claude は、利用者に、注文番号を尋ねます。」札から Claude へ矢印。Claude から利用者の画面へ矢印。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { ScreenBox } from "./lib/chain";
import { Arrow, Chip, colors, Slip } from "./lib/parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "const message = [",
  '  "order_id は A- と数字 4 桁です。",',
  '  "入力は名前でした。",',
  '  "利用者に注文番号を尋ねてください。",',
  '].join("");',
  "content: message,",
  "is_error: true,",
];

export default function Fix({ beats }: MotionProps) {
  const at = useBeats(beats, [3.0, 3.4, 3.8, 4.0, 3.6]);
  const time = useSeconds();
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={330}
        width={1000}
        fontSize={30}
        time={time}
        lit={[
          { at: beats[0].start, lines: [2] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [5, 6] },
          { at: beats[4].start, lines: [3] },
        ]}
        underlines={[{ line: 6, text: "is_error", color: colors.accent, from: beats[3].start }]}
      />
      <Slip
        x={1450}
        y={160}
        width={680}
        title={at(3) > 0.05 ? "tool_result" : "結果の文"}
        titleColor={colors.app}
        rows={[
          { text: "違い     入力は名前", opacity: progress(at(0), 0.3, 0.4) },
          { text: "正しい形 A- と 4 桁", opacity: progress(at(1), 0.3, 0.4) },
          { text: "次の一手 番号を尋ねる", opacity: progress(at(2), 0.3, 0.4) },
        ]}
        fontSize={30}
        border={colors.app}
        amount={progress(at(0), 0.2, 0.4)}
      />
      <Arrow
        from={{ x: 1450, y: 380 }}
        to={{ x: 1370, y: 560 }}
        color={colors.ink}
        draw={progress(at(4), 0.2, 0.5)}
      />
      <Chip
        x={1330}
        y={620}
        text="Claude"
        color={colors.claude}
        solid
        font={36}
        amount={progress(at(4), 0.1, 0.4)}
      />
      <Arrow
        from={{ x: 1440, y: 620 }}
        to={{ x: 1580, y: 620 }}
        color={colors.claude}
        draw={progress(at(4), 0.8, 0.5)}
      />
      <ScreenBox
        x={1740}
        y={620}
        width={300}
        amount={progress(at(4), 0.6, 0.4)}
        lines={["注文番号を", "ご確認ください"]}
      />
    </Stage>
  );
}
