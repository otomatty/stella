// 文と動きの対応 (左に会話の枠、右にメモリーのファイル)
// 0 「古い結果を外す前に、必要な情報を書き出します。」枠に青の依頼と灰色の結果 4 つ。
// 1 「コンテキストの編集は、外す前に、Claude へ警告を送ります。」枠の上に紫の「警告」の札。
// 2 「Claude は、その結果を、メモリーのファイルに保存します。」結果から右のファイルへ矢印、要点の札。
// 3 「外れたあとも、ファイルから読み直せます。」古い結果が点線の「外した」になり、ファイルから枠へ戻る矢印。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Blk, colors, Mark, progress, Stage, useBeats, Win } from "./lib/kit";

const X = 160;
const W = 600;
const FX = 1120;

export default function Clear({ beats }: MotionProps) {
  const at = useBeats(beats);
  const stack = (k: number) => progress(at(0), 0.1 + k * 0.12, 0.35);
  const warn = progress(at(1), 0, 0.5);
  const save = progress(at(2), 0, 0.6);
  const note = progress(at(2), 0.5, 0.4);
  const gone = progress(at(3), 0, 0.5);
  const back = progress(at(3), 0.4, 0.5);
  return (
    <Stage>
      <Win x={X} y={150} w={W + 40} h={740} title="会話">
        <Blk
          x={X + 20}
          y={175}
          w={W}
          h={70}
          lines={["依頼"]}
          fill={colors.blue}
          ink="white"
          amount={stack(0)}
        />
        {[1, 2, 3, 4].map((k) => (
          <Blk
            key={k}
            x={X + 20}
            y={265 + (k - 1) * 120}
            w={W}
            h={100}
            lines={[gone > 0.5 ? "外した" : `結果 ${k}`]}
            fill={gone > 0.5 ? "white" : colors.gray}
            ink={gone > 0.5 ? colors.mute : colors.ink}
            stroke={gone > 0.5 ? colors.mute : undefined}
            dashed={gone > 0.5}
            amount={stack(k)}
          />
        ))}
      </Win>
      <Blk
        x={X + 230}
        y={760}
        w={180}
        h={64}
        lines={["警告"]}
        fill={colors.violet}
        ink="white"
        amount={warn}
      />
      <Win x={FX} y={300} w={560} h={360} title="メモリーのファイル" stroke={colors.violet}>
        <Blk
          x={FX + 20}
          y={330}
          w={520}
          h={100}
          lines={["結果の要点"]}
          fill={colors.soft}
          amount={note}
        />
      </Win>
      <Arrow
        from={{ x: X + W + 60, y: 440 }}
        to={{ x: FX - 20, y: 440 }}
        amount={save}
        color={colors.violet}
      />
      <Arrow
        from={{ x: FX - 20, y: 560 }}
        to={{ x: X + W + 60, y: 560 }}
        amount={back}
        color={colors.violet}
        dashed
      />
      <Mark kind="ok" x={FX + 500} y={270} amount={back} />
    </Stage>
  );
}
