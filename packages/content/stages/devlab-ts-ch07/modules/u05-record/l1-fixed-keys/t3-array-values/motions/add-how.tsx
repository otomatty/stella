// 文と動きの対応 (左にコード、右に図)。動画の文は 4 つ。
// 0 「コードでは、配架予定 plan は、ジャンルごとに題名の配列を持ちます。」1〜5 行目を明るくし、青い札 plan (三つの棚) を出す。
// 1 「まず、...plan で、元の予定の棚をそのまま入れます。」7 行目を明るくし、...plan に青の下線。紫の札 next に三つの棚が青い題名で入る。
// 2 「次に、角かっこの genre で、替える棚を指します。」...plan の下線を外し、[genre] に紫の下線。next の novel の棚に紫の枠と「genre」の札が付き、題名が薄くなる。
// 3 「その棚には、今の題名に title を足した、新しい配列を入れます。」[...plan[genre], title] に紫の下線。novel の棚に青い「雨の本」と紫の「月の本」が並ぶ。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,180,976,416])
// 0: plan の札 [1044,170,832,190]、棚 [1068,230,248,110]・[1336,230,248,110]・[1604,230,248,110]。
// 1: 0 に next の札 [1044,430,832,190]、棚 [1068,490,248,110]・[1336,490,248,110]・[1604,490,248,110]。
// 2: 1 に紫の枠 [1336,490,248,110]、札 [1336,442,120,40]。
// 3: 2 の枠の中に「雨の本」[1350,544,102,44]・「月の本」[1460,544,102,44]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  CardFrame,
  Mono,
  ShelfCanvas,
  PlanCode,
  Shelf,
  baseChips,
  blue,
  genres,
  slotX,
  useMotionTime,
  violet,
} from "./shelf-parts";

export default function AddHow({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.6, 0.8, 0.8, 1]);
  const base = progress(0);
  const copy = progress(1);
  const pick = progress(2);
  const added = progress(3);
  return (
    <ShelfCanvas>
      <PlanCode
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1, 2, 3, 4] },
          { at: beats[1].start, lines: [6] },
        ]}
        underlines={[
          { line: 6, text: "...plan", color: blue, from: beats[1].start, to: beats[2].start },
          { line: 6, text: "[genre]", color: violet, from: beats[2].start, to: beats[3].start },
          { line: 6, text: "[...plan[genre], title]", color: violet, from: beats[3].start },
        ]}
      />
      <CardFrame y={170} color={blue} name="plan" tail=": Plan" opacity={base} />
      {genres.map((genre, index) => (
        <Shelf
          key={genre}
          index={index}
          y={170}
          name={genre}
          chips={baseChips[genre].map((text) => ({ text, color: blue }))}
          opacity={base}
        />
      ))}
      <CardFrame y={430} color={violet} name="next" opacity={copy} />
      {genres.map((genre, index) => {
        const isNovel = genre === "novel";
        const chips = baseChips[genre].map((text) => ({
          text,
          color: blue,
          opacity: isNovel ? 1 - 0.75 * pick * (1 - added) : 1,
        }));
        if (isNovel) chips.push({ text: "月の本", color: violet, opacity: added });
        return (
          <Shelf
            key={genre}
            index={index}
            y={430}
            name={genre}
            chips={chips}
            frame={isNovel ? violet : undefined}
            frameOpacity={pick}
            opacity={copy}
          />
        );
      })}
      <g opacity={pick}>
        <rect x={slotX(1)} y={442} width={120} height={40} rx={10} fill={violet} />
        <Mono x={slotX(1) + 60} y={462} size={24} fill="#FFFFFF" anchor="middle">
          genre
        </Mono>
      </g>
    </ShelfCanvas>
  );
}
