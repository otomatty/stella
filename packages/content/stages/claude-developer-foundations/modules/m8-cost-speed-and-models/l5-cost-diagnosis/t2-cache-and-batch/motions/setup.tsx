// 文と動きの対応 (左に system のコード、右にバッチと問い合わせのカード)
// 0 「コードでは、手引きは system のブロックです。」2・3 行目を明るくし、text に青の下線。右に q-0001 のカードと青い手引き。
// 1 「このブロックに、cache_control を付けます。」4〜6 行目を明るくし、手引きに灰の「cache」札。
// 2 「同じブロックを、バッチの全件に入れます。」点線のバッチの枠が出て、q-0002 のカードにも同じ手引きと札。
// 3 「どの件も、手引きは読み込みになると見込みます。」4 行目を明るくし、両方のカードに灰の「読み込み」札。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, RequestCard, SETUP_CODE, Tag } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { useSeconds } from "./lib/time";

export default function Setup({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  return (
    <Stage>
      <CodePane
        lines={SETUP_CODE}
        x={40}
        y={330}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1, 2] },
          { at: beats[1].start, lines: [3, 4, 5] },
          { at: beats[2].start, lines: [0, 1, 2, 3, 4, 5, 6] },
          { at: beats[3].start, lines: [3] },
        ]}
        underlines={[
          { line: 2, text: '"text"', color: colors.guide, from: beats[0].start },
          { line: 3, text: '"cache_control"', color: colors.cache, from: beats[1].start },
        ]}
      />
      <Appear x={1150} y={200} amount={progress(at(2), 0, 0.4)}>
        <rect
          width={680}
          height={620}
          rx={26}
          fill="none"
          stroke={colors.batch}
          strokeWidth={5}
          strokeDasharray="14 10"
        />
        <text x={30} y={-18} fontSize={30} fontWeight={700} fill={colors.batch}>
          バッチ
        </text>
      </Appear>
      <RequestCard
        x={1190}
        y={250}
        id="q-0001"
        amount={progress(at(0), 0, 0.5)}
        flag={progress(at(1), 0.1, 0.4)}
        kind="read"
        kindAmount={progress(at(3), 0, 0.4)}
      />
      <RequestCard
        x={1190}
        y={520}
        id="q-0002"
        amount={progress(at(2), 0.2, 0.5)}
        flag={progress(at(2), 0.3, 0.4)}
        kind="read"
        kindAmount={progress(at(3), 0.3, 0.4)}
      />
      <Tag x={1190} y={752} text="…全件に同じ手引き" font={24} amount={progress(at(2), 0.5, 0.4)} />
    </Stage>
  );
}
