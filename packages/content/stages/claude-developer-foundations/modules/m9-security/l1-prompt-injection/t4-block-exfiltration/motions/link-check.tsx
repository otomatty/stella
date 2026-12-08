// 文と動きの対応 (回答のリンクを、画面に出す前に確かめる)
// 0 「Claude は、自分の出力にだけ現れた URL を、取得できません。」Claude の机と、出力の中の URL の札に ✕。
// 1 「でも、回答に書かれたリンクを、利用者が開くことはあります。」回答の箱に 2 つのリンクが並ぶ。
// 2 「そこで、このアプリでは、画面に出す前にリンクを確かめます。」確認の矢印と画面の箱。
// 3 「登録済みのヘルプページへのリンクだけを、残します。」ヘルプのリンクが画面へ。もう一方に ✕。
import { useCurrentFrame, useVideoConfig } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { Arrow, Box, Check, Chip, ClaudeDesk, colors, Cross } from "./lib/ui";

export default function LinkCheck({ beats }: MotionProps) {
  const at = useBeats(beats, [4.0, 4.0, 3.8, 4.0]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <Appear x={300} y={800} amount={progress(at(0), 0, 0.5)}>
        <ClaudeDesk breath={Math.sin((time * Math.PI * 2) / 4) * 2.5} />
      </Appear>
      <Chip
        x={300}
        y={250}
        text="自分の出力にだけある URL"
        color={colors.outside}
        font={30}
        amount={progress(at(0), 1.0, 0.4)}
      />
      <Cross x={560} y={250} amount={progress(at(0), 2.0, 0.3)} size={20} />
      <Box
        x={960}
        y={560}
        w={560}
        h={400}
        label="回答"
        color={colors.claude}
        amount={progress(at(1), 0.2, 0.4)}
      >
        <text y={-70} textAnchor="middle" fontSize={34} fill={colors.ink}>
          登録済みのヘルプ
        </text>
        <text y={70} textAnchor="middle" fontSize={34} fill={colors.ink}>
          登録にないページ
        </text>
      </Box>
      <Box
        x={1650}
        y={420}
        w={420}
        h={140}
        label="画面"
        color={colors.green}
        amount={progress(at(2), 0.2, 0.4)}
      >
        <text y={12} textAnchor="middle" fontSize={34} fill={colors.ink}>
          登録済みのヘルプ
        </text>
      </Box>
      <Arrow
        from={{ x: 1260, y: 490 }}
        to={{ x: 1420, y: 440 }}
        color={colors.ink}
        draw={progress(at(2), 0.8, 0.5)}
      />
      <Check x={1340} y={400} amount={progress(at(3), 0.2, 0.3)} />
      <Cross x={1340} y={650} amount={progress(at(3), 1.2, 0.3)} size={20} />
    </Stage>
  );
}
