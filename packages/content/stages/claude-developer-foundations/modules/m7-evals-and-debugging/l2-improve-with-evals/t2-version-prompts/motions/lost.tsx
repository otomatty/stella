// 文と動きの対応 (左に共有メモ、右に先週と今週の評価の結果)
// 0 「注文サポートの指示は、共有メモに書いてあります。」共有メモの札が出る (指示の 2 行)。
// 1 「先週は 20 件中 18 件、今週は 17 件が合格でした。」先週の結果、続けて今週の結果が出る。
// 2 「メモは上書きされ、先週の指示は残っていません。」2 行目が古い文から新しい文に書き換わる。
// 3 「減った理由を、指示までたどりたいと思います。」書き換わった行をピンクの点線の枠で囲む。
// 4 「どうすればよいでしょうか。」ピンクの「?」が出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, colors } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const NOTE = { x: 90, y: 250, w: 760, h: 460 };

export default function Lost({ beats }: MotionProps) {
  const at = useBeats(beats);
  const over = progress(at(2), 0.1, 0.5);
  const wish = progress(at(3), 0, 0.4);
  const lineX = NOTE.x + NOTE.w / 2;
  return (
    <Stage>
      <Card
        x={NOTE.x}
        y={NOTE.y}
        w={NOTE.w}
        h={NOTE.h}
        tag="共有メモ"
        tagColor={colors.prompt}
        lines={[]}
        fill="#DCE7FD"
        amount={progress(at(0), 0, 0.5)}
      />
      <Appear amount={progress(at(0), 0.3, 0.5)}>
        <text
          x={lineX}
          y={NOTE.y + 250}
          textAnchor="middle"
          fontSize={36}
          fontWeight={600}
          fill={colors.ink}
        >
          あなたは書店の注文サポートです。
        </text>
        <g opacity={1 - over}>
          <text
            x={lineX}
            y={NOTE.y + 340}
            textAnchor="middle"
            fontSize={36}
            fontWeight={600}
            fill={colors.ink}
          >
            回答は、ていねいに答える。
          </text>
        </g>
        <g opacity={over}>
          <text
            x={lineX}
            y={NOTE.y + 340}
            textAnchor="middle"
            fontSize={36}
            fontWeight={600}
            fill={colors.ink}
          >
            回答は、短く答える。
          </text>
        </g>
      </Appear>
      <rect
        x={NOTE.x + 40}
        y={NOTE.y + 293}
        width={NOTE.w - 80}
        height={72}
        rx={14}
        fill="none"
        stroke={colors.accent}
        strokeWidth={5}
        strokeDasharray="12 10"
        opacity={wish}
      />
      <Card
        x={1060}
        y={270}
        w={760}
        h={150}
        tag="先週"
        tagColor={colors.ink}
        lines={["合格 18 / 20"]}
        font={44}
        amount={progress(at(1), 0, 0.45)}
      />
      <Card
        x={1060}
        y={500}
        w={760}
        h={150}
        tag="今週"
        tagColor={colors.ink}
        lines={["合格 17 / 20"]}
        font={44}
        amount={progress(at(1), 0.7, 0.45)}
      />
      <Appear x={1440} y={820} amount={progress(at(4), 0, 0.4)}>
        <text textAnchor="middle" fontSize={170} fontWeight={700} fill={colors.accent}>
          ?
        </text>
      </Appear>
    </Stage>
  );
}
