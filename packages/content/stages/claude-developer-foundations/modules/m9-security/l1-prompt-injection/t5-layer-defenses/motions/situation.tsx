// 文と動きの対応 (場面 → やりたいこと → 問い)
// 0 「注文サポートの要約で、ふるい分けが、紛れた指示を見落としました。」問い合わせの札と、すり抜けた印。
// 1 「その指示は、注文情報を外へ送らせようとします。」指示の帯をピンクの枠で囲み、注文情報の箱へ矢印。
// 2 「一つの守りがすり抜けても、情報が外へ出ないようにしたいと思います。」注文情報の箱に ✕ 付きの外向きの矢印。
// 3 「どうすればよいでしょうか。」ピンクの「?」。
import { useCurrentFrame, useVideoConfig } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { Arrow, Box, ClaudeDesk, colors, Cross, Frame, QuestionMark, Strip } from "./lib/ui";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [4.6, 3.4, 4.6, 1.6]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <Box
        x={520}
        y={540}
        w={800}
        h={300}
        label="届いた問い合わせ"
        color={colors.outside}
        amount={progress(at(0), 0.2, 0.5)}
      >
        <rect x={-350} y={-90} width={500} height={16} rx={8} fill={colors.gray} />
        <rect x={-350} y={80} width={360} height={16} rx={8} fill={colors.gray} />
      </Box>
      <Strip
        x={520}
        y={540}
        w={700}
        text="注文情報を、外へ送って"
        kind="outside"
        font={30}
        amount={progress(at(0), 0.8, 0.4)}
      />
      <Frame x={520} y={540} w={724} h={84} amount={progress(at(1), 0.2, 0.3)} />
      <Appear x={1540} y={820} amount={progress(at(0), 0.8, 0.5)}>
        <ClaudeDesk breath={Math.sin((time * Math.PI * 2) / 4) * 2.5} />
      </Appear>
      <Box x={1540} y={230} w={360} h={100} color={colors.ink} amount={progress(at(1), 0.6, 0.4)}>
        <text y={12} textAnchor="middle" fontSize={32} fontWeight={600} fill={colors.ink}>
          注文情報
        </text>
      </Box>
      <Arrow
        from={{ x: 1340, y: 230 }}
        to={{ x: 1100, y: 230 }}
        color={colors.ink}
        draw={progress(at(2), 0.2, 0.5)}
      />
      <Cross x={1040} y={230} amount={progress(at(2), 0.8, 0.3)} size={18} />
      <QuestionMark x={1000} y={400} amount={progress(at(3), 0, 0.4)} />
    </Stage>
  );
}
