// 文と動きの対応 (左にコード、右に型の札)。コードの枠は [24,220,976,~310] (fontSize 26、1 行 39px)。
// 0 「コードでは、棚卸しの一覧は引数 items です。」2 行目を明るくし、items に青の下線。青い上のパネル「items の型」と札 3 つ (T・null・undefined) が出る。
// 1 「空欄でない本だけを残す判定を、filter に渡します。」4・5 行目を明るくし、item != null に青の下線。間に青の札「item != null」が出る。
// 2 「判定の戻り値の型に、item is T と書きます。」5 行目のまま、item is T に紫の下線。間の札が紫の「item is T」に替わる。
// 3 「真を返した item は、T の型として扱われます。」下のパネル「結果の型」が出る。T は実線、null と undefined はピンクの破線の跡。
// 4 「だから、戻り値は T の配列になります。」3 行目を明るくし、T[] に紫の下線。下のパネルの T の札をピンクの輪が囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 上のパネル [1044,200,832,200]、札 [1068,290,250,76]・[1334,290,250,76]・[1600,290,250,76]。
// 1: 札 [1204,414,512,52]。
// 2: 1 の札が紫に替わる。
// 3: 下のパネル [1044,470,832,200]、札 [1068,560,250,76] (T)・[1334,560,250,76]・[1600,560,250,76] (跡)。
// 4: 輪 [1060,552,266,92]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Banner,
  Canvas,
  Chip,
  Panel,
  Ring,
  blue,
  bottomY,
  ink,
  topY,
  useMotionTime,
  violet,
} from "./compact-parts";

const lines = [
  "function present<T>(",
  "  items: readonly (T | null | undefined)[],",
  "): T[] {",
  "  return items.filter(",
  "    (item): item is T => item != null,",
  "  );",
  "}",
];

export default function PredicateHow({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.4, 1.6, 1.6, 1.6, 1.6]);
  const upper = progress(0, 0.3, 0.8);
  const judge = progress(1, 0.2, 0.6);
  const predicate = progress(2, 0.2, 0.6);
  const lower = progress(3, 0.2, 0.7);
  const ghost = progress(3, 0.7, 1.0) > 0.5 ? 1 : 0;
  const ring = progress(4, 0.2, 0.6);
  return (
    <Canvas>
      <CodePane
        lines={lines}
        x={24}
        y={220}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [3, 4, 5] },
          { at: beats[2].start, lines: [4] },
          { at: beats[4].start, lines: [2] },
        ]}
        underlines={[
          { line: 1, text: "items", color: blue, from: beats[0].start, to: beats[1].start },
          { line: 4, text: "item != null", color: blue, from: beats[1].start, to: beats[2].start },
          { line: 4, text: "item is T", color: violet, from: beats[2].start, to: beats[4].start },
          { line: 2, text: "T[]", color: violet, from: beats[4].start },
        ]}
      />
      <Panel top={topY} title="items の型" color={blue} opacity={upper} />
      <Chip top={topY} slot={0} label="T" kind="type" opacity={upper} />
      <Chip top={topY} slot={1} label="null" kind="nullish" opacity={upper} />
      <Chip top={topY} slot={2} label="undefined" kind="nullish" opacity={upper} />
      <Banner text="item != null" color={blue} opacity={judge * (1 - predicate)} />
      <Banner text="item is T" color={violet} opacity={predicate} />
      <Panel top={bottomY} title="結果の型" color={ink} opacity={lower} />
      <Chip top={bottomY} slot={0} label="T" kind="type" opacity={lower} />
      <Chip top={bottomY} slot={1} label="null" kind="nullish" opacity={lower} ghost={ghost} />
      <Chip top={bottomY} slot={2} label="undefined" kind="nullish" opacity={lower} ghost={ghost} />
      <Ring x={1060} y={552} w={266} h={92} opacity={ring} />
    </Canvas>
  );
}
