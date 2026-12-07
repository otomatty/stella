// 文と動きの対応 (図だけ。コードに書かれない決まりを見せる)
// 0 「上げたファイルは、同じワークスペースの API キーなら、どれからでも読めます。」左のワークスペースの枠に file_id の札。右に API キーの札が 2 つ、札へ矢印。
// 1 「ファイルは、利用者や会話ごとには分かれていません。」枠の下に「利用者・会話の区切りなし」の札。
// 2 「利用者の画面から届いた file_id を、そのまま使ってはいけません。」API キーが薄くなる。右に利用者の画面、アプリへ file_id が届き、赤の ✕。
// 3 「ほかの利用者が上げたファイルを、読ませてしまうおそれがあります。」アプリから枠の札へ赤い矢印。
// 4 「利用者とファイルの対応は、アプリで持ちます。」アプリの箱に対応表が出て、緑の ○。赤い矢印は薄くなる。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Arrow, Circle, colors, Cross, Pill, progress, Stage, useBeats } from "./lib/kit";

export default function SharedWorkspace({ beats }: MotionProps) {
  const at = useBeats(beats, [4.0, 3.0, 3.6, 3.6, 3.0]);
  const keys = progress(at(0), 0, 0.5) * (1 - progress(at(2), 0, 0.5));
  return (
    <Stage>
      <Appear x={0} y={0} amount={progress(at(0), 0, 0.5)}>
        <rect
          x={60}
          y={250}
          width={780}
          height={520}
          rx={28}
          fill="none"
          stroke={colors.violet}
          strokeWidth={6}
          strokeDasharray="14 10"
        />
        <text x={100} y={314} fontSize={34} fontWeight={700} fill={colors.violet}>
          ワークスペース
        </text>
      </Appear>
      <Pill
        x={450}
        y={520}
        text="file_id"
        color={colors.blue}
        solid
        font={40}
        mono
        amount={progress(at(0), 0.4, 0.4)}
      />
      <Pill x={1130} y={400} text="API キー" color={colors.ink} font={32} amount={keys} />
      <Pill x={1130} y={640} text="API キー" color={colors.ink} font={32} amount={keys} />
      <g opacity={keys}>
        <Arrow
          from={{ x: 1020, y: 420 }}
          to={{ x: 560, y: 500 }}
          color={colors.ink}
          draw={progress(at(0), 1.4, 0.6)}
          width={5}
        />
        <Arrow
          from={{ x: 1020, y: 620 }}
          to={{ x: 560, y: 540 }}
          color={colors.ink}
          draw={progress(at(0), 2.0, 0.6)}
          width={5}
        />
      </g>
      <Pill
        x={450}
        y={850}
        text="利用者・会話の区切りなし"
        color={colors.accent}
        font={30}
        amount={progress(at(1), 0.3, 0.4)}
      />
      <Appear x={1480} y={300} amount={progress(at(2), 0.3, 0.4)}>
        <rect x={-150} y={-60} width={300} height={120} rx={18} fill={colors.gray} />
        <text y={12} textAnchor="middle" fontSize={32} fontWeight={600} fill={colors.ink}>
          利用者の画面
        </text>
      </Appear>
      <Pill
        x={1480}
        y={420}
        text="file_id"
        color={colors.blue}
        solid
        font={28}
        mono
        amount={progress(at(2), 0.8, 0.4)}
      />
      <Arrow
        from={{ x: 1480, y: 470 }}
        to={{ x: 1480, y: 580 }}
        color={colors.blue}
        draw={progress(at(2), 1.2, 0.6)}
      />
      <Appear x={1480} y={680} amount={progress(at(2), 0.5, 0.4)}>
        <rect
          x={-260}
          y={-90}
          width={520}
          height={180}
          rx={20}
          fill="white"
          stroke={colors.ink}
          strokeWidth={5}
        />
        <text x={-230} y={-40} fontSize={30} fontWeight={700} fill={colors.ink}>
          アプリ
        </text>
        <g opacity={progress(at(4), 0.4, 0.5)}>
          <text x={-230} y={14} fontSize={28} fontWeight={600} fill={colors.ink}>
            利用者 A
          </text>
          <text x={-230} y={58} fontSize={28} fontWeight={600} fill={colors.ink}>
            利用者 B
          </text>
          <text x={-90} y={14} fontSize={28} fill={colors.ink}>
            →
          </text>
          <text x={-90} y={58} fontSize={28} fill={colors.ink}>
            →
          </text>
          <Pill x={80} y={6} text="file_id" color={colors.blue} solid font={22} mono />
          <Pill x={80} y={50} text="file_id" color={colors.blue} solid font={22} mono />
        </g>
      </Appear>
      <Cross
        x={1190}
        y={520}
        amount={progress(at(2), 2.0, 0.4) * (1 - progress(at(4), 0, 0.4))}
        size={26}
      />
      <g opacity={progress(at(3), 0, 0.3) * (1 - progress(at(4), 0, 0.5) * 0.8)}>
        <Arrow
          from={{ x: 1200, y: 700 }}
          to={{ x: 600, y: 560 }}
          color={colors.red}
          draw={progress(at(3), 0.2, 0.9)}
        />
      </g>
      <Circle x={1180} y={800} amount={progress(at(4), 1.0, 0.4)} r={30} />
    </Stage>
  );
}
