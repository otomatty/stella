// 文と動きの対応 (アプリとサーバーのやり取り。時間は上から下へ)
// 0 「アプリはまず、使えるツールの一覧を尋ねます。」アプリ→サーバーの矢印「tools/list」。
// 1 「サーバーは、ツールの一覧を返します。」サーバー→アプリの矢印「ツールの一覧」。
// 2 「アプリは、使うツールを決めて、実行を頼みます。」アプリ→サーバーの矢印「tools/call」。
// 3 「サーバーは、実行した結果を返します。」サーバー→アプリの矢印「実行の結果」。
// 4 「約束が同じなので、アプリが違っても、やり取りは同じです。」4 本の矢印をまとめてピンクの枠で囲む。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear } from "./lib/shared";
import { Arrow, Box, colors } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

const A = 470;
const S = 1450;
export default function Protocol({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 2.4, 3.6, 2.6, 3.4]);
  const frame = progress(at(4), 0, 0.4);
  return (
    <Stage>
      <Box x={A} y={170} w={440} h={120} color={colors.app} title="アプリ" />
      <Box x={S} y={170} w={440} h={120} color={colors.server} title="MCP サーバー" />
      <path
        d={`M ${A} 240 L ${A} 900`}
        stroke={colors.gray}
        strokeWidth={5}
        strokeDasharray="12 10"
      />
      <path
        d={`M ${S} 240 L ${S} 900`}
        stroke={colors.gray}
        strokeWidth={5}
        strokeDasharray="12 10"
      />
      <Arrow
        from={{ x: A + 10, y: 360 }}
        to={{ x: S - 10, y: 360 }}
        color={colors.app}
        draw={progress(at(0), 0.8, 0.7)}
        label="tools/list"
        labelMono
        labelFont={34}
      />
      <Arrow
        from={{ x: S - 10, y: 520 }}
        to={{ x: A + 10, y: 520 }}
        color={colors.server}
        draw={progress(at(1), 0.2, 0.7)}
        label="ツールの一覧"
        labelFont={32}
      />
      <Arrow
        from={{ x: A + 10, y: 680 }}
        to={{ x: S - 10, y: 680 }}
        color={colors.app}
        draw={progress(at(2), 1.2, 0.7)}
        label="tools/call"
        labelMono
        labelFont={34}
      />
      <Arrow
        from={{ x: S - 10, y: 840 }}
        to={{ x: A + 10, y: 840 }}
        color={colors.server}
        draw={progress(at(3), 0.2, 0.7)}
        label="実行の結果"
        labelFont={32}
      />
      <Appear x={960} y={600} amount={frame}>
        <rect
          x={-560}
          y={-300}
          width={1120}
          height={620}
          rx={28}
          fill="none"
          stroke={colors.accent}
          strokeWidth={4}
          strokeDasharray="12 8"
        />
      </Appear>
    </Stage>
  );
}
