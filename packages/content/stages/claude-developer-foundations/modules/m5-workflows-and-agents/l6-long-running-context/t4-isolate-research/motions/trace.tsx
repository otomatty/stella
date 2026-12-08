// 文と動きの対応 (親の会話と調査担当の会話。依頼は右へ、報告は左へ)
// 0 「親が、Agent ツールで、調査を頼みます。」親に青の依頼。右へ矢印、中ほどに「Agent」の札。
// 1 「渡るのは、prompt に書いた文字列だけです。」調査担当の枠に青の「prompt の文字列」が入る。
// 2 「調査担当は、白紙の会話から始めます。」点線の「親の会話」に ✕。
// 3 「3 つの倉庫の記録は、調査担当の中に積まれます。」灰色の記録が 3 つ積まれる。
// 4 「親に戻るのは、最後の報告だけです。」左へ矢印と「最後の報告」の札。
// 5 「親の会話には、3 行の要約だけが増えます。」親に青の「要約 3 行」。○。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Blk, colors, Mark, progress, Stage, useBeats, Win } from "./lib/kit";

const PX = 120;
const CX = 1100;
const PW = 640;
const CW = 660;

export default function Trace({ beats }: MotionProps) {
  const at = useBeats(beats);
  const ask = progress(at(0), 0, 0.4);
  const go = progress(at(0), 0.3, 0.5);
  const given = progress(at(1), 0, 0.5);
  const blank = progress(at(2), 0, 0.4);
  const rec = (i: number) => progress(at(3), i * 0.3, 0.4);
  const back = progress(at(4), 0, 0.6);
  const sum = progress(at(5), 0, 0.4);
  return (
    <Stage>
      <Win x={PX} y={150} w={PW} h={740} title="親の会話">
        <Blk
          x={PX + 20}
          y={175}
          w={PW - 40}
          h={70}
          lines={["返品の理由を調べる"]}
          fill={colors.blue}
          ink="white"
          amount={ask}
        />
        <Blk
          x={PX + 20}
          y={265}
          w={PW - 40}
          h={110}
          lines={["要約 3 行"]}
          fill={colors.blue}
          ink="white"
          amount={sum}
        />
      </Win>
      <Win x={CX} y={150} w={CW} h={740} title="調査担当の会話" stroke={colors.violet}>
        <Blk
          x={CX + 20}
          y={175}
          w={CW - 40}
          h={70}
          lines={["prompt の文字列"]}
          fill={colors.blue}
          ink="white"
          amount={given}
        />
        {["倉庫 A", "倉庫 B", "倉庫 C"].map((n, i) => (
          <Blk
            key={n}
            x={CX + 20}
            y={265 + i * 140}
            w={CW - 40}
            h={125}
            lines={[`${n} の記録`]}
            amount={rec(i)}
          />
        ))}
        <Blk
          x={CX + 20}
          y={730}
          w={CW - 40}
          h={70}
          lines={["親の会話"]}
          fill="white"
          ink={colors.mute}
          stroke={colors.mute}
          dashed
          amount={blank}
        />
        <Mark kind="ng" x={CX + CW - 80} y={765} amount={blank} />
      </Win>
      <Arrow
        from={{ x: PX + PW + 20, y: 300 }}
        to={{ x: CX - 20, y: 300 }}
        amount={go}
        color={colors.blue}
      />
      <Blk
        x={PX + PW + 40}
        y={200}
        w={280}
        h={64}
        lines={["Agent"]}
        mono
        font={28}
        fill={colors.soft}
        amount={ask}
      />
      <Arrow
        from={{ x: CX - 20, y: 640 }}
        to={{ x: PX + PW + 20, y: 640 }}
        amount={back}
        color={colors.blue}
      />
      <Blk
        x={PX + PW + 40}
        y={660}
        w={280}
        h={64}
        lines={["最後の報告"]}
        font={26}
        fill={colors.soft}
        amount={back}
      />
      <Mark kind="ok" x={PX + PW - 60} y={120} amount={sum} />
    </Stage>
  );
}
