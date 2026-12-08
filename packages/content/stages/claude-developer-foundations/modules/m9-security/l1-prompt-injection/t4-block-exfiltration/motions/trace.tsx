// 文と動きの対応 (たどる。注文情報が外へ出る道を 1 本ずつ)
// 0 「注文情報が、外へ出る道を、たどります。」左に「注文情報」の箱、右に「外の宛先」の箱。
// 1 「一つ目は、外へ送るツールです。」上の道の矢印と札。
// 2 「二つ目は、Claude が URL へアクセスすることです。」中の道。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { progress, Stage, useBeats } from "./lib/shared";
import { Arrow, Box, Chip, colors } from "./lib/ui";

const ROWS = [
  { y: 400, text: "外へ送るツール" },
  { y: 680, text: "URL へのアクセス" },
];

export default function Trace({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 2.6, 3.6]);
  return (
    <Stage>
      <Box
        x={260}
        y={540}
        w={380}
        h={160}
        label="守りたい情報"
        color={colors.ink}
        amount={progress(at(0), 0.2, 0.4)}
      >
        <text y={12} textAnchor="middle" fontSize={40} fontWeight={600} fill={colors.ink}>
          注文情報
        </text>
      </Box>
      <Box
        x={1680}
        y={540}
        w={380}
        h={520}
        color={colors.outside}
        amount={progress(at(0), 1.0, 0.4)}
      >
        <text y={12} textAnchor="middle" fontSize={40} fontWeight={600} fill={colors.ink}>
          外の宛先
        </text>
      </Box>
      {ROWS.map((r, i) => (
        <g key={r.text}>
          <Arrow
            from={{ x: 470, y: 540 }}
            to={{ x: 690, y: r.y }}
            color={colors.red}
            draw={progress(at(i + 1), 0.1, 0.5)}
          />
          <Chip
            x={960}
            y={r.y}
            text={r.text}
            color={colors.ink}
            font={34}
            amount={progress(at(i + 1), 0.4, 0.4)}
          />
          <Arrow
            from={{ x: 1230, y: r.y }}
            to={{ x: 1470, y: r.y }}
            color={colors.red}
            draw={progress(at(i + 1), 0.8, 0.5)}
          />
        </g>
      ))}
    </Stage>
  );
}
