// 文と動きの対応 (中継で送る直前に確かめる)
// 0 「通信は、送る直前に、中継の仕組みで確かめます。」左に Claude の机、中央に中継の箱と許可リスト。
// 1 「許可リストにある宛先だけが、通ります。」上の矢印が通って「許可した宛先」へ。○。
// 2 「リストにない宛先への送信は、そこで止まります。」下の矢印が中継の手前で止まり ✕。
// 3 「リストには、業務に要る宛先だけを入れます。」許可リストを枠で囲む。
import { useCurrentFrame, useVideoConfig } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { Arrow, Box, Check, ClaudeDesk, colors, Cross, Frame, MONO } from "./lib/ui";

export default function Allowlist({ beats }: MotionProps) {
  const at = useBeats(beats, [4.6, 3.0, 3.6, 3.6]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <Appear x={300} y={800} amount={progress(at(0), 0, 0.5)}>
        <ClaudeDesk breath={Math.sin((time * Math.PI * 2) / 4) * 2.5} />
      </Appear>
      <Box
        x={990}
        y={540}
        w={420}
        h={500}
        label="通信の中継"
        color={colors.claude}
        amount={progress(at(0), 1.0, 0.5)}
      >
        <text y={-60} textAnchor="middle" fontSize={28} fill={colors.ink}>
          許可リスト
        </text>
        <text
          y={0}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={32}
          fontWeight={600}
          fill={colors.ink}
        >
          docs.example.com
        </text>
      </Box>
      <Frame x={990} y={572} w={400} h={100} amount={progress(at(3), 0.3, 0.3)} />
      <Arrow
        from={{ x: 500, y: 640 }}
        to={{ x: 760, y: 640 }}
        color={colors.green}
        draw={progress(at(1), 0.1, 0.5)}
      />
      <Arrow
        from={{ x: 1220, y: 640 }}
        to={{ x: 1470, y: 640 }}
        color={colors.green}
        draw={progress(at(1), 0.7, 0.5)}
      />
      <Box x={1680} y={640} w={380} h={120} color={colors.green} amount={progress(at(1), 0.1, 0.4)}>
        <text y={12} textAnchor="middle" fontSize={34} fontWeight={600} fill={colors.ink}>
          許可した宛先
        </text>
      </Box>
      <Check x={1450} y={560} amount={progress(at(1), 1.3, 0.3)} />
      <Arrow
        from={{ x: 500, y: 440 }}
        to={{ x: 680, y: 440 }}
        color={colors.red}
        draw={progress(at(2), 0.1, 0.5)}
      />
      <Cross x={730} y={440} amount={progress(at(2), 0.7, 0.3)} size={20} />
      <Box
        x={1680}
        y={440}
        w={380}
        h={120}
        color={colors.outside}
        dash
        amount={progress(at(2), 0.1, 0.4)}
      >
        <text y={12} textAnchor="middle" fontSize={34} fontWeight={600} fill={colors.ink}>
          外の宛先
        </text>
      </Box>
    </Stage>
  );
}
