// 文と動きの対応 (左にコード、右に図)。文は 6 つ。
// 0 「コードでは、書名は文字列の配列 titles です。」1 行目を明るくし、titles に紫の下線。紫の札 titles に Clouds・Birds・Atlas の 3 枚が出る。
// 1 「文字列の大小は、localeCompare で比べます。」2 行目を明るくし、localeCompare に紫の下線。Atlas と Birds の札が矢印で結ばれ、矢印の上に localeCompare。
// 2 「Atlas を Birds と比べると、負の数が返ります。」2・4 行目を明るくする。ピンクの札「負の数」が出る。
// 3 「負の数は、Atlas を先に並べる合図です。」4 行目を明るくする。Atlas の札の上に「先に並ぶ」が出る。
// 4 「sort の比較関数に、localeCompare を使います。」3 行目を明るくし、a.localeCompare に紫の下線。titles の札にピンクの枠が付く。
// 5 「titles は、Atlas、Birds、Clouds の順になりました。」5 行目を明るくする。titles の 3 枚が逆順に入れ替わる。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,180,976,*])
// 0: titles の札 [1044,170,832,230]、Clouds [1068,230,240,140]、Birds [1340,230,240,140]、Atlas [1612,230,240,140]。
// 1: 比べる行 Atlas [1044,500,240,110]・Birds [1636,500,240,110]、矢印 [1284,555,352,0]、localeCompare [1355,510,236,36]。
// 2: 負の数 [1260,670,400,96]。
// 3: 「先に並ぶ」 [1054,458,220,40]。
// 4: titles の札にピンクの枠 [1036,162,848,246]。比べる行・「負の数」・「先に並ぶ」は薄くなる。
// 5: Atlas [1068,230,240,140]、Birds [1340,230,240,140]、Clouds [1612,230,240,140] に入れ替わる。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Canvas, Jp, Mono, Tile, ink, pink, useMotionTime, violet, white } from "./locale-parts";

const lines = [
  'const titles = ["Clouds", "Birds", "Atlas"];',
  'const order = "Atlas".localeCompare("Birds");',
  "titles.sort((a, b) => a.localeCompare(b));",
  "console.log(order); // 負の数",
  'console.log(titles); // ["Atlas", "Birds", "Clouds"]',
];

export default function LocaleHow({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.6, 0.6, 0.7, 0.6, 0.8, 1.0]);
  const array = progress(0);
  const compare = progress(1);
  const result = progress(2);
  const first = progress(3);
  const sorting = progress(4);
  const swap = progress(5, 0, 0.6);
  const dim = 1 - 0.7 * sorting;
  const slot = (index: number) => 1068 + 272 * index;
  const place = (from: number, to: number) => slot(from) + (slot(to) - slot(from)) * swap;
  const cloudsX = place(0, 2);
  const birdsX = slot(1);
  const atlasX = place(2, 0);
  return (
    <Canvas>
      <CodePane
        x={24}
        y={180}
        width={976}
        fontSize={26}
        lines={lines}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [1, 3] },
          { at: beats[3].start, lines: [3] },
          { at: beats[4].start, lines: [2] },
          { at: beats[5].start, lines: [4] },
        ]}
        underlines={[
          { line: 0, text: "titles", color: violet, from: beats[0].start, to: beats[1].start },
          {
            line: 1,
            text: "localeCompare",
            color: violet,
            from: beats[1].start,
            to: beats[4].start,
          },
          { line: 2, text: "localeCompare", color: violet, from: beats[4].start },
        ]}
      />
      <Tile x={1044} y={170} width={832} height={230} color={violet} opacity={array} glow={sorting}>
        <Mono x={1068} y={202} fill={violet}>
          titles
        </Mono>
      </Tile>
      {(
        [
          ["Clouds", cloudsX],
          ["Birds", birdsX],
          ["Atlas", atlasX],
        ] as const
      ).map(([name, x]) => (
        <Tile key={name} x={x} y={230} width={240} height={140} color={violet} opacity={array}>
          <Mono x={x + 120} y={300} size={38} fill={violet} anchor="middle">
            {name}
          </Mono>
        </Tile>
      ))}
      <g opacity={compare * dim}>
        <Tile x={1044} y={500} width={240} height={110} color={violet}>
          <Mono x={1164} y={555} size={38} fill={violet} anchor="middle">
            Atlas
          </Mono>
        </Tile>
        <Tile x={1636} y={500} width={240} height={110} color={violet}>
          <Mono x={1756} y={555} size={38} fill={violet} anchor="middle">
            Birds
          </Mono>
        </Tile>
        <line x1={1296} y1={555} x2={1612} y2={555} stroke={ink} strokeWidth={6} />
        <polygon points="1626,555 1604,541 1604,569" fill={ink} />
        <Mono x={1460} y={526} size={26} fill={violet} anchor="middle">
          localeCompare
        </Mono>
      </g>
      <g opacity={first * dim}>
        <rect x={1054} y={456} width={220} height={40} rx={20} fill={ink} />
        <Jp x={1164} y={477} size={26} fill={white} anchor="middle">
          先に並ぶ
        </Jp>
      </g>
      <g opacity={result * dim}>
        <rect
          x={1260}
          y={670}
          width={400}
          height={96}
          rx={20}
          fill={white}
          stroke={pink}
          strokeWidth={5}
        />
        <Jp x={1460} y={718} size={46} fill={pink} anchor="middle">
          負の数
        </Jp>
      </g>
    </Canvas>
  );
}
