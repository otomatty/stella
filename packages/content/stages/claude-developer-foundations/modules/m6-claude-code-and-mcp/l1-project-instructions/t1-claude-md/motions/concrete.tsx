// 文と動きの対応 (左に CLAUDE.md、右に確かめやすさ)
// 0 「「コードを整える」とだけ書くと、守れたか確かめられません。」2 行目を明るくする。右に「確かめられない」の札と赤の✕。
// 1 「「インデントは 2 文字の空白」なら、見て確かめられます。」2 行目を書き換える。札が「見て確かめられる」と緑の○に替わる。
// 2 「ファイルは、200 行より短く保ちます。」コードを薄くする。右に、短い棒 (200 行より短い)。
// 3 「長いと、コンテキストを多く使い、守られにくくなるためです。」長い棒と赤の✕。長い棒をピンクの枠で囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Check, Cross, Label } from "./lib/parts";
import { Board, colors, useSeconds } from "./lib/shared";

const LINES = ["# 注文サポートの約束", "- コードを整える", "- コミットの前に npm test を走らせる"];

export default function Concrete({ beats }: MotionProps) {
  const time = useSeconds();
  return (
    <Board
      beats={beats}
      items={[
        {
          show: -1,
          children: (
            <g>
              <Label
                x={64}
                y={364}
                text="CLAUDE.md"
                mono
                color={colors.violet}
                font={28}
                weight={700}
              />
              <CodePane
                lines={LINES}
                x={40}
                y={380}
                width={1000}
                time={time}
                lit={[
                  { at: beats[0].start, lines: [1] },
                  { at: beats[2].start, lines: [] },
                ]}
                swaps={[{ line: 1, to: "- インデントは 2 文字の空白", at: beats[1].start }]}
              />
            </g>
          ),
        },
        {
          show: 0,
          hide: 1,
          children: (
            <g>
              <rect x={1140} y={380} width={700} height={130} rx={18} fill={colors.soft} />
              <Label x={1180} y={460} text="確かめられない" font={36} />
              <Cross x={1780} y={445} s={20} />
            </g>
          ),
        },
        {
          show: 1,
          hide: 2,
          children: (
            <g>
              <rect x={1140} y={380} width={700} height={130} rx={18} fill={colors.soft} />
              <Label x={1180} y={460} text="見て確かめられる" font={36} />
              <Check x={1780} y={445} r={24} />
            </g>
          ),
        },
        {
          show: 2,
          children: (
            <g>
              <Label x={1140} y={410} text="ファイルの長さ" font={30} color={colors.muted} />
              <rect x={1140} y={440} width={300} height={60} rx={14} fill={colors.violet} />
              <Label x={1166} y={481} text="200 行より短い" color="white" font={28} />
            </g>
          ),
        },
        {
          show: 3,
          ring: { box: [1140, 540, 640, 60], from: 3 },
          children: (
            <g>
              <rect x={1140} y={540} width={640} height={60} rx={14} fill={colors.muted} />
              <Label x={1166} y={581} text="それより長い" color="white" font={28} />
              <Cross x={1830} y={570} s={18} />
              <Label x={1140} y={650} text="コンテキストを多く使い、" font={28} />
              <Label x={1140} y={696} text="守られにくくなる" font={28} />
            </g>
          ),
        },
      ]}
    />
  );
}
