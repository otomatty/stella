// 文と動きの対応 (左に応答の JSON、右に図)
// 0 「拒否の応答は、このような形で届きます。」JSON の枠が出る。
// 1 「stop_reason には refusal が入り、content は空です。」2〜3 行目を明るくし、content に青・stop_reason に紫の下線。
// 2 「stop_details には、拒否の理由が入ります。」4〜7 行目を明るくし stop_details に琥珀の下線。右上に「拒否の理由」の札。
// 3 「explanation は、人が読むための説明です。」6 行目を明るくし explanation に琥珀の下線。札から利用者の画面の箱へ矢印、画面に説明の文。
// 4 「文面は変わることがあるので、表示に使い、中身で分岐しません。」6 行目のまま。画面の下に if (explanation === …) の札と赤い ✕。
// 5 「利用者に伝えたあと、必要なら別のモデルで送り直します。」札を薄くし、「別のモデルで送り直す」の札を出す。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { amber, blue, PANE, refusalJson, violet } from "./lib/code-lines";
import { Arrow, MONO, ScreenBox } from "./lib/flow";
import { Chip, colors } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Shape({ beats }: MotionProps) {
  const at = useBeats(beats, [1.8, 2.8, 2.2, 2.4, 3.0, 2.6]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const wrong = progress(at(4), 0.5, 0.3);
  return (
    <Stage>
      <Appear x={512} y={480} amount={progress(at(0), 0, 0.5)}>
        <g transform="translate(-512 -480)">
          <CodePane
            lines={refusalJson}
            {...PANE}
            time={time}
            lit={[
              { at: beats[1].start, lines: [1, 2] },
              { at: beats[2].start, lines: [3, 4, 5, 6] },
              { at: beats[3].start, lines: [5] },
            ]}
            underlines={[
              { line: 1, text: "content", color: blue, from: beats[1].start },
              { line: 2, text: "stop_reason", color: violet, from: beats[1].start },
              { line: 3, text: "stop_details", color: amber, from: beats[2].start },
              { line: 5, text: "explanation", color: amber, from: beats[3].start },
            ]}
          />
        </g>
      </Appear>
      <Appear x={1450} y={250} amount={progress(at(2), 0.1, 0.4)}>
        <text
          y={-52}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={30}
          fill={amber}
          fontWeight={600}
        >
          stop_details
        </text>
        <rect
          x={-210}
          y={-30}
          width={420}
          height={96}
          rx={18}
          fill="white"
          stroke={amber}
          strokeWidth={5}
        />
        <text y={32} textAnchor="middle" fontSize={34} fontWeight={600} fill={colors.ink}>
          拒否の理由
        </text>
      </Appear>
      <ScreenBox x={1450} y={600} amount={progress(at(3), 0, 0.4)} text="説明の文" />
      <Arrow
        from={{ x: 1450, y: 330 }}
        to={{ x: 1450, y: 468 }}
        color={amber}
        draw={progress(at(3), 0.3, 0.5)}
      />
      <Appear
        x={1450}
        y={820}
        amount={progress(at(4), 0, 0.4)}
        opacity={1 - progress(at(5), 0, 0.3) * 0.7}
      >
        <rect
          x={-280}
          y={-34}
          width={560}
          height={68}
          rx={14}
          fill="white"
          stroke={colors.gray}
          strokeWidth={4}
        />
        <text y={10} textAnchor="middle" fontFamily={MONO} fontSize={28} fill={colors.ink}>
          {'if (explanation === "…")'}
        </text>
        <g opacity={wrong} stroke={colors.error} strokeWidth={8} strokeLinecap="round">
          <path d="M 300 -22 L 344 22" />
          <path d="M 344 -22 L 300 22" />
        </g>
      </Appear>
      <Chip
        x={1450}
        y={910}
        text="別のモデルで送り直す"
        color={violet}
        font={28}
        amount={progress(at(5), 0.2, 0.4)}
      />
    </Stage>
  );
}
