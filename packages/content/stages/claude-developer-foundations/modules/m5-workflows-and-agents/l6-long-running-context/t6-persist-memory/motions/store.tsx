// 文と動きの対応 (2 つのセッションと、共通のメモリーストア)
// 0 「もう 1 つ、記憶の置き場を、別に持つ方法があります。」下に紫の点線の置き場。
// (メモリーストアの語を言う文は用語の文なので、動きの番号には含まれない)
// 1 「ストアは、セッションを作るときに、resources で付けます。」左に「セッション 1」、置き場から矢印。
// 2 「付けたストアは、フォルダーとして、セッションに現れます。」セッション 1 に「/mnt/memory/」の札。
// 3 「エージェントは、普通のファイル操作で、読み書きします。」「読む」「書く」の札。
// 4 「次のセッションにも、同じストアを付けられます。」右に「セッション 2」、矢印と「/mnt/memory/」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Blk, colors, progress, Stage, useBeats, Win } from "./lib/kit";

const W = 560;
const L = 120;
const R = 1240;

export default function Store({ beats }: MotionProps) {
  const at = useBeats(beats);
  const store = progress(at(0), 0, 0.5);
  const s1 = progress(at(1), 0, 0.5);
  const a1 = progress(at(1), 0.3, 0.5);
  const dir1 = progress(at(2), 0, 0.5);
  const ops = progress(at(3), 0, 0.4);
  const s2 = progress(at(4), 0, 0.5);
  const a2 = progress(at(4), 0.3, 0.5);
  const dir2 = progress(at(4), 0.7, 0.4);
  return (
    <Stage>
      <Win x={L} y={170} w={W + 40} h={360} title="セッション 1" amount={s1}>
        <Blk
          x={L + 20}
          y={200}
          w={W}
          h={90}
          lines={["/mnt/memory/"]}
          mono
          fill={colors.violet}
          ink="white"
          amount={dir1}
        />
        <Blk x={L + 20} y={320} w={270} h={80} lines={["読む"]} amount={ops} />
        <Blk x={L + 310} y={320} w={270} h={80} lines={["書く"]} amount={ops} />
      </Win>
      <Win x={R} y={170} w={W + 40} h={360} title="セッション 2" amount={s2}>
        <Blk
          x={R + 20}
          y={200}
          w={W}
          h={90}
          lines={["/mnt/memory/"]}
          mono
          fill={colors.violet}
          ink="white"
          amount={dir2}
        />
      </Win>
      <Blk
        x={560}
        y={700}
        w={800}
        h={130}
        lines={["記憶の置き場"]}
        fill="white"
        ink={colors.violet}
        stroke={colors.violet}
        dashed
        amount={store}
      />
      <Arrow
        from={{ x: 700, y: 690 }}
        to={{ x: L + 300, y: 545 }}
        amount={a1}
        color={colors.violet}
      />
      <Arrow
        from={{ x: 1220, y: 690 }}
        to={{ x: R + 300, y: 545 }}
        amount={a2}
        color={colors.violet}
      />
    </Stage>
  );
}
