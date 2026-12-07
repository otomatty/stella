// 文と動きの対応 (2 本の流れを並べる)
// 0 「ただし、必要になってから読むぶん、手間が 1 回増えます。」上の行 (先に全部入れる) と下の行 (必要なときに読む) が出る。
// 1 「先に入れておく方法より、時間はかかります。」下の行の「ファイルを読む」の札を囲む。
// 2 「そのぶん、枠の中を小さく保てます。」各行の右に小さな枠。上は満杯、下はわずか。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Blk, colors, progress, Stage, Win, useBeats } from "./lib/kit";

export default function Slower({ beats }: MotionProps) {
  const at = useBeats(beats);
  const rows = progress(at(0), 0, 0.5);
  const read = progress(at(1), 0, 0.4);
  const small = progress(at(2), 0, 0.5);
  return (
    <Stage>
      <text x={80} y={230} fontSize={34} fontWeight={700} fill={colors.ink} opacity={rows}>
        先に全部入れる
      </text>
      <Blk x={80} y={260} w={300} h={100} lines={["送る"]} amount={rows} />
      <Arrow from={{ x: 390, y: 310 }} to={{ x: 470, y: 310 }} amount={rows} color={colors.mute} />
      <Blk
        x={480}
        y={260}
        w={300}
        h={100}
        lines={["答える"]}
        amount={rows}
        fill={colors.violet}
        ink="white"
      />
      <text x={80} y={580} fontSize={34} fontWeight={700} fill={colors.ink} opacity={rows}>
        必要なときに読む
      </text>
      <Blk x={80} y={610} w={300} h={100} lines={["送る"]} amount={rows} />
      <Arrow from={{ x: 390, y: 660 }} to={{ x: 470, y: 660 }} amount={rows} color={colors.mute} />
      <Blk
        x={480}
        y={610}
        w={360}
        h={100}
        lines={["ファイルを読む"]}
        amount={rows}
        fill={colors.blue}
        ink="white"
        focus={read}
      />
      <Arrow from={{ x: 850, y: 660 }} to={{ x: 930, y: 660 }} amount={rows} color={colors.mute} />
      <Blk
        x={940}
        y={610}
        w={300}
        h={100}
        lines={["答える"]}
        amount={rows}
        fill={colors.violet}
        ink="white"
      />
      <Win x={1450} y={180} w={300} h={220} title="コンテキスト" amount={small}>
        <rect x={1470} y={200} width={260} height={180} rx={12} fill={colors.gray} />
      </Win>
      <Win x={1450} y={530} w={300} h={220} title="コンテキスト" amount={small}>
        <rect x={1470} y={680} width={260} height={50} rx={12} fill={colors.blue} />
      </Win>
    </Stage>
  );
}
