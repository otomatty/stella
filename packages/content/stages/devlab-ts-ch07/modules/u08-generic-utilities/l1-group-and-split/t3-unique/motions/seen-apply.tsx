// 文と動きの対応 (左にコード 13 行、右に図。前の場面の図と同じ位置)
// 図は最初から、T の札、本の札 3 枚の「items」、空の「seen」「result」の箱が出ている。
// 0 「一冊目の星の庭は、森田が seen に無いので残します。」7 行目を明るくする。星の庭にピンクの枠、key に森田。
//   森田が seen へ、星の庭が result へ動く。
// 1 「二冊目の月の船は、森田が seen にあるので通りません。」星の庭の枠が月の船へ移り、key に森田。
//   seen の森田にピンクの枠。月の船が薄くなり、ピンクの ✕ が付く。
// 2 「三冊目の海の地図は、岡本が seen に無いので残します。」月の船の印と seen の枠が消える。
//   海の地図にピンクの枠、key に岡本。岡本が seen へ、海の地図が result へ動く。
// 3 「星の庭と海の地図の二冊が、result に残りました。」12 行目を明るくし、result の箱にピンクの枠。
// 4 「T は Book なので、戻り値も Book の配列です。」2 行目を明るくし、T の 4 か所に紫の下線。T の札にピンクの枠。
//   result の名前の横に紫の「T[]」が出て、青の「Book[]」に替わる。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,170,1110,x]、1 行 39px)
// 0: 星の庭の枠 [1172,222,226,100]、key の札 [1260,350,150,60]。seen の中に森田 [1204,510,150,60]、result の中に星の庭 [1204,683,210,84]。
// 1: 月の船の枠 [1412,222,226,100]、✕ [1587,230,36,36]、seen の森田の枠 [1196,502,166,76]。
// 2: 海の地図の枠 [1652,222,226,100]、seen の中に岡本 [1374,510,150,60]、result の中に海の地図 [1434,683,210,84]。
// 3: result の枠 [1172,652,716,146]。
// 4: T の札の枠 [1172,72,346,96]、「T[]」 [1300,608,110,46] → 「Book[]」 [1300,608,190,46]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  appear,
  ArrayBox,
  BookChip,
  blue,
  Cross,
  Diagram,
  easeInOut,
  easeOut,
  firstOfEachLines,
  itemX,
  itemY,
  KeyChip,
  keyAt,
  lerp,
  MonoLabel,
  PinkFrame,
  resultBox,
  resultSlot,
  seenBox,
  seenSlot,
  titles,
  TypeChip,
  useBeatProgress,
  useSeconds,
  violet,
} from "./seen-parts";

export default function SeenApply({ beats }: MotionProps) {
  const time = useSeconds();
  const progress = useBeatProgress(beats, [3.4, 3.0, 3.4, 2.4, 3.0]);
  // 一冊目
  const frame0 = easeOut(progress(0, 0, 0.3)) * (1 - easeOut(progress(1, 0, 0.3)));
  const key0 = easeOut(progress(0, 0.3, 0.3));
  const moveKey0 = easeInOut(progress(0, 1.0, 0.8));
  const moveBook0 = easeInOut(progress(0, 1.9, 0.9));
  // 二冊目
  const frame1 = easeOut(progress(1, 0, 0.3)) * (1 - easeOut(progress(2, 0, 0.3)));
  const key1 = easeOut(progress(1, 0.3, 0.3)) * (1 - easeOut(progress(2, 0, 0.3)));
  const match = easeOut(progress(1, 0.9, 0.3)) * (1 - easeOut(progress(2, 0, 0.3)));
  const blocked = easeOut(progress(1, 1.6, 0.4));
  // 三冊目
  const frame2 = easeOut(progress(2, 0, 0.3)) * (1 - easeOut(progress(3, 0, 0.3)));
  const key2 = easeOut(progress(2, 0.3, 0.3));
  const moveKey2 = easeInOut(progress(2, 1.0, 0.8));
  const moveBook2 = easeInOut(progress(2, 1.9, 0.9));
  // 結果と型
  const resultFrame = easeOut(progress(3, 0, 0.4)) * (1 - easeOut(progress(4, 0, 0.3)));
  const tagFrame = easeOut(progress(4, 0, 0.3));
  const typeChip = easeOut(progress(4, 0.2, 0.3));
  const bookArray = easeOut(progress(4, 1.4, 0.4));

  const seen0 = seenSlot(0);
  const seen1 = seenSlot(1);
  const res0 = resultSlot(0);
  const res1 = resultSlot(1);
  const lit = [
    { at: beats[0].start, lines: [6] },
    { at: beats[3].start, lines: [11] },
    { at: beats[4].start, lines: [1] },
  ];

  return (
    <Diagram>
      <CodePane
        lines={firstOfEachLines}
        x={24}
        y={170}
        width={1110}
        fontSize={26}
        time={time}
        lit={lit}
        underlines={[
          { line: 1, text: "T", nth: 1, color: violet, from: beats[4].start },
          { line: 1, text: "T", nth: 2, color: violet, from: beats[4].start },
          { line: 1, text: "T", nth: 3, color: violet, from: beats[4].start },
          { line: 1, text: "T", nth: 4, color: violet, from: beats[4].start },
        ]}
      />
      <rect
        x={1180}
        y={80}
        width={330}
        height={80}
        rx={20}
        fill="#fff"
        stroke={violet}
        strokeWidth={6}
      />
      <TypeChip x={1196} y={90} width={64} label="T" />
      <text
        x={1300}
        y={120}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="JetBrains Mono"
        fontWeight={700}
        fontSize={40}
      >
        =
      </text>
      <TypeChip x={1336} y={90} width={156} label="Book" color={blue} />
      <PinkFrame x={1180} y={80} width={330} height={80} opacity={tagFrame} radius={28} />
      <MonoLabel x={1180} y={215} text="items" />
      {titles.map((title, index) => (
        <BookChip
          key={title}
          x={itemX[index] ?? 0}
          y={itemY}
          title={title}
          opacity={index === 1 ? 1 - 0.65 * blocked : 1}
        />
      ))}
      <ArrayBox {...seenBox} name="seen" show={1} frame={0} />
      <ArrayBox
        {...resultBox}
        name="result"
        show={1}
        frame={resultFrame}
        nameAfter={
          <g>
            <g opacity={typeChip * (1 - bookArray)} transform={appear(1355, 650, typeChip)}>
              <TypeChip x={1300} y={608} width={110} height={46} label="T[]" fontSize={30} />
            </g>
            <g opacity={bookArray}>
              <TypeChip
                x={1300}
                y={608}
                width={190}
                height={46}
                label="Book[]"
                color={blue}
                fontSize={30}
              />
            </g>
          </g>
        }
      />
      <PinkFrame x={itemX[0]} y={itemY} width={210} height={84} opacity={frame0} radius={22} />
      <PinkFrame x={itemX[1]} y={itemY} width={210} height={84} opacity={frame1} radius={22} />
      <PinkFrame x={itemX[2]} y={itemY} width={210} height={84} opacity={frame2} radius={22} />
      <Cross cx={itemX[1] + 182} cy={itemY + 22} opacity={blocked} />
      <MonoLabel
        x={1180}
        y={392}
        text="key"
        opacity={Math.max(key0 * (1 - moveKey0), key1, key2 * (1 - moveKey2))}
      />
      <KeyChip x={keyAt.x} y={keyAt.y} label="森田" opacity={key0 * (1 - moveKey0)} />
      <KeyChip x={keyAt.x} y={keyAt.y} label="森田" opacity={key1} />
      <KeyChip x={keyAt.x} y={keyAt.y} label="岡本" opacity={key2 * (1 - moveKey2)} />
      <KeyChip
        x={lerp(keyAt.x, seen0.x, moveKey0)}
        y={lerp(keyAt.y, seen0.y, moveKey0)}
        label="森田"
        opacity={moveKey0}
      />
      <KeyChip
        x={lerp(keyAt.x, seen1.x, moveKey2)}
        y={lerp(keyAt.y, seen1.y, moveKey2)}
        label="岡本"
        opacity={moveKey2}
      />
      <PinkFrame x={seen0.x} y={seen0.y} width={150} height={60} opacity={match} radius={22} />
      <BookChip
        x={lerp(itemX[0], res0.x, moveBook0)}
        y={lerp(itemY, res0.y, moveBook0)}
        title="星の庭"
        opacity={moveBook0}
      />
      <BookChip
        x={lerp(itemX[2], res1.x, moveBook2)}
        y={lerp(itemY, res1.y, moveBook2)}
        title="海の地図"
        opacity={moveBook2}
      />
    </Diagram>
  );
}
