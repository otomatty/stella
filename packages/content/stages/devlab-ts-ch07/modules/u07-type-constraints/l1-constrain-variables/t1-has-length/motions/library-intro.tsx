// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域。物はすべて机の天板 y 640 より上)
// 0 「町の図書室に、書名の札が 2 枚あります。」青い札「月の本」「星」が並ぶ。「月の本」は横に長く、「星」は短い。
// 1 「本の一覧も、2 つあります。」右に、2 冊並んだ一覧と、1 冊だけの一覧が出る。
// 2 「書名でも本の一覧でも、長い方を選びたいと思います。」「月の本」と 2 冊の一覧に、ピンクの枠が付く。
// 3 「渡せるものを、長さを持つものに限るには、どう書けばよいでしょうか。」中央の上にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 「月の本」 [150,380,340,130]、「星」 [570,380,150,130]。
// 1: 2 冊の一覧 [1090,300,240,220]、1 冊の一覧 [1550,300,110,220]。
// 2: 枠 [140,370,360,150]、[1080,290,260,240]。
// 3: 「?」 [880,120,160,160]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { blue, Stage, pink, ValueCard, useMotionTime } from "./length-parts";

function Book({ x, y, opacity }: { x: number; y: number; opacity: number }) {
  return (
    <g opacity={opacity}>
      <rect x={x} y={y} width={110} height={220} rx={12} fill={blue} />
      <rect x={x} y={y} width={22} height={220} rx={10} fill="#1B4FC4" />
      <rect x={x + 44} y={y + 40} width={46} height={10} rx={5} fill="#fff" opacity={0.8} />
    </g>
  );
}

function Caption({
  x,
  width,
  label,
  opacity,
}: {
  x: number;
  width: number;
  label: string;
  opacity: number;
}) {
  return (
    <g opacity={opacity}>
      <rect x={x} y={560} width={width} height={56} rx={28} fill="#fff" opacity={0.92} />
      <text
        x={x + width / 2}
        y={588}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={30}
        fontWeight={700}
      >
        {label}
      </text>
    </g>
  );
}

export default function LibraryIntro({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [2.0, 1.6, 2.4, 2.6]);
  const names = progress(0, 0.2, 0.8);
  const lists = progress(1, 0.1, 0.7);
  const frames = progress(2, 0.5, 1.1);
  const question = progress(3, 0, 0.4);
  return (
    <Stage>
      <ValueCard
        x={150}
        y={380}
        width={340}
        height={130}
        label="月の本"
        fontSize={56}
        family="Noto Sans JP"
        opacity={names}
        frame={frames}
      />
      <ValueCard
        x={570}
        y={380}
        width={150}
        height={130}
        label="星"
        fontSize={56}
        family="Noto Sans JP"
        opacity={names}
      />
      <Caption x={355} width={160} label="書名の札" opacity={names} />
      <Book x={1090} y={300} opacity={lists} />
      <Book x={1220} y={300} opacity={lists} />
      <Book x={1550} y={300} opacity={lists} />
      <rect
        x={1080}
        y={290}
        width={260}
        height={240}
        rx={26}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={frames}
      />
      <Caption x={1280} width={190} label="本の一覧" opacity={lists} />
      <g opacity={question}>
        <rect x={880} y={120} width={160} height={160} rx={40} fill="#fff" opacity={0.92} />
        <text
          x={960}
          y={204}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={140}
          fontWeight={700}
          fill={pink}
        >
          ?
        </text>
      </g>
    </Stage>
  );
}
