// 文と動きの対応 (左に plugin.json、右に依存先の公開バージョン)
// 0 「依存するプラグインは、dependencies に名前と範囲を書きます。」3〜5 行目を明るくし warehouse-data に紫の下線。右に紫の「warehouse-data」の札と 4 つのバージョン。
// (用語「依存のバージョンの範囲」の文は共通処理が重ねて出すので、この部品の beats には入らない。以降の番号は beats の添字)
// 1 「チルダ 2.1.0 は、2.1 系の修正バージョンを受け入れます。」4 行目を明るくし ~2.1.0 に青の下線。2.1.0 と 2.1.3 を青の枠で囲み「~2.1.0」の札を出す。
// 2 「2.2.0 は範囲の外なので、受け入れません。」2.2.0 と 2.0.5 に赤の ✕。
// 3 「範囲の外へは、自分で試してから、広げます。」青の点線の枠が 2.2.0 まで広がり「試してから広げる」の札。
//
// 主な矩形 [x, y, 幅, 高さ]: コード [24,300,976,330]、バージョンの列 [1260,400,480,360]。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, progress, Stage, useBeats, useTime } from "./lib/shared";
import { colors, Pill, XMark } from "./lib/parts";

const LINES = [
  "{",
  '  "name": "stock-report-kit",',
  '  "version": "1.0.0",',
  '  "dependencies": [',
  '    { "name": "warehouse-data", "version": "~2.1.0" }',
  "  ]",
  "}",
];
const VERSIONS = ["2.0.5", "2.1.0", "2.1.3", "2.2.0"];
const Y = (i: number) => 440 + i * 120;

export default function Manifest({ beats }: MotionProps) {
  const at = useBeats(beats, [4.0, 4.4, 3.2, 3.6]);
  const time = useTime();
  const show = progress(at(0), 0.8, 0.5);
  const range = progress(at(1), 0.4, 0.5);
  const out = progress(at(2), 0.4, 0.4);
  const wide = progress(at(3), 0.3, 0.5);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={24}
        y={300}
        width={976}
        fontSize={28}
        time={time}
        lit={[
          { at: beats[0].start, lines: [3, 4, 5] },
          { at: beats[1].start, lines: [4] },
          { at: beats[2].start, lines: [4] },
          { at: beats[3].start, lines: [4] },
        ]}
        underlines={[
          { line: 4, text: "warehouse-data", color: colors.violet, from: beats[0].start },
          { line: 4, text: "~2.1.0", color: colors.blue, from: beats[1].start },
        ]}
      />
      <Pill
        x={1480}
        y={330}
        text="warehouse-data"
        mono
        font={34}
        fill={colors.violet}
        color="white"
        amount={progress(at(0), 0.4, 0.4)}
      />
      {VERSIONS.map((v, i) => {
        const inRange = i === 1 || i === 2;
        return (
          <Pill
            key={v}
            x={1480}
            y={Y(i)}
            text={v}
            mono
            font={36}
            fill={inRange ? (range > 0.5 ? colors.blue : "white") : "white"}
            color={inRange && range > 0.5 ? "white" : colors.ink}
            stroke={colors.gray}
            amount={show}
            opacity={1 - (i === 0 || i === 3 ? out * 0.5 : 0)}
          />
        );
      })}
      <Appear x={1480} y={(Y(1) + Y(2)) / 2} amount={range}>
        <rect
          x={-130}
          y={-110}
          width={260}
          height={220}
          rx={26}
          fill="none"
          stroke={colors.blue}
          strokeWidth={8}
        />
      </Appear>
      <Pill
        x={1760}
        y={(Y(1) + Y(2)) / 2}
        text="~2.1.0"
        mono
        font={34}
        fill={colors.blue}
        color="white"
        amount={range}
      />
      <XMark x={1650} y={Y(3)} amount={out} size={26} />
      <XMark x={1650} y={Y(0)} amount={out} size={26} />
      <Appear x={1480} y={(Y(1) + Y(3)) / 2} amount={wide}>
        <rect
          x={-150}
          y={-190}
          width={300}
          height={380}
          rx={30}
          fill="none"
          stroke={colors.blue}
          strokeWidth={6}
          strokeDasharray="18 14"
        />
      </Appear>
      <Pill
        x={1480}
        y={Y(3) + 120}
        text="試してから広げる"
        font={30}
        fill="white"
        stroke={colors.blue}
        amount={wide}
      />
    </Stage>
  );
}
