// 文と動きの対応 (古い会話から、新しい会話へ)
// 0 「/clear で、新しい会話を始めます。」左に灰色の古い会話、矢印と「/clear」、右に空の枠。
// 1 「確かめた条件を、1 つにまとめます。」右の枠に青の「新しい依頼」。
// 2 「休業日を除く、という条件を書きます。」1 つ目の札が入る。
// 3 「出力に休業日がないか、テストで確かめる、と書きます。」2 つ目の札が入る。
// 4 「学んだことを入れた、1 つの依頼で始めます。」依頼を囲み ○。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Blk, colors, Mark, progress, Stage, useBeats, Win } from "./lib/kit";

const OX = 100;
const NX = 960;
const NW = 820;

export default function Fresh({ beats }: MotionProps) {
  const at = useBeats(beats);
  const next = progress(at(0), 0, 0.5);
  const link = progress(at(0), 0.3, 0.5);
  const ask = progress(at(1), 0, 0.4);
  const a = progress(at(2), 0, 0.4);
  const b = progress(at(3), 0, 0.4);
  const done = progress(at(4), 0, 0.4);
  return (
    <Stage>
      <Win x={OX} y={150} w={480} h={740} title="これまでの会話">
        {[0, 1, 2, 3].map((i) => (
          <Blk
            key={`old${i}`}
            x={OX + 20}
            y={175 + i * 110}
            w={440}
            h={90}
            lines={["…"]}
            fill={colors.soft}
            ink={colors.mute}
          />
        ))}
      </Win>
      <Arrow
        from={{ x: OX + 500, y: 520 }}
        to={{ x: NX - 20, y: 520 }}
        amount={link}
        color={colors.violet}
      />
      <Blk
        x={OX + 590}
        y={440}
        w={240}
        h={64}
        lines={["/clear"]}
        mono
        font={28}
        fill={colors.soft}
        amount={next}
      />
      <Win x={NX} y={150} w={NW} h={740} title="新しい会話" amount={next} stroke={colors.violet}>
        <Blk
          x={NX + 20}
          y={175}
          w={NW - 40}
          h={70}
          lines={["確かめた条件を 1 つに"]}
          fill={colors.blue}
          ink="white"
          amount={ask}
          focus={done}
        />
        <Blk
          x={NX + 20}
          y={265}
          w={NW - 40}
          h={110}
          lines={["営業日カレンダーの休業日を除き、", "日別件数を集計する"]}
          font={26}
          amount={a}
          focus={done}
        />
        <Blk
          x={NX + 20}
          y={395}
          w={NW - 40}
          h={110}
          lines={["休業日の 5 月 6 日が出力にないか、", "テスト結果で確かめる"]}
          font={26}
          amount={b}
          focus={done}
        />
      </Win>
      <Mark kind="ok" x={NX + NW - 60} y={120} amount={done} />
    </Stage>
  );
}
