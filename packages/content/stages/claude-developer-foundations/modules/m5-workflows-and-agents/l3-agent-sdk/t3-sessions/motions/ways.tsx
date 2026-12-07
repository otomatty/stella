// 文と動きの対応 (左にフォルダーとセッション、右に 3 つの戻り方)
// 0 「同じフォルダーに、セッションが 2 つ保存されています。」枠「このフォルダー」と s42・s81 の行が出る (s81 に「最新」)。
// 1 「continue は、フォルダーで最新のセッションを続けます。」右上の continue の札が出て、s81 へ矢印。
// 2 「resume は、ID で指したセッションを続けます。」resume の札が出て、s42 へ矢印。
// 3 「fork は、履歴を写して、別の道を試します。」fork の札が出て、枠の中に s43 (s42 の写し) の行が出る。
// 4 「O-42 の続きなら、resume で s42 を指します。」resume の札と s42 の行をピンクの枠で囲み、ほかを薄くする。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Line, MONO } from "./lib/parts";
import { SessionRow } from "./lib/session";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

function Method({
  y,
  name,
  desc,
  color,
  amount,
  frame = 0,
  opacity = 1,
}: {
  y: number;
  name: string;
  desc: string;
  color: string;
  amount: number;
  frame?: number;
  opacity?: number;
}) {
  return (
    <Appear x={1450} y={y} amount={amount} opacity={opacity}>
      <rect
        x={-330}
        y={-58}
        width={660}
        height={116}
        rx={16}
        fill="white"
        stroke={color}
        strokeWidth={5}
      />
      <text x={-300} y={-6} fontFamily={MONO} fontSize={34} fontWeight={700} fill={color}>
        {name}
      </text>
      <text x={-300} y={36} fontSize={28} fill={colors.ink}>
        {desc}
      </text>
      <rect
        x={-340}
        y={-68}
        width={680}
        height={136}
        rx={22}
        fill="none"
        stroke={colors.accent}
        strokeWidth={5}
        opacity={frame}
      />
    </Appear>
  );
}

export default function Ways({ beats }: MotionProps) {
  const at = useBeats(beats, [3.6, 4.0, 3.6, 3.8, 3.8]);
  const focus = progress(at(4), 0, 0.4);
  return (
    <Stage>
      <Appear x={440} y={575} amount={progress(at(0), 0, 0.4)}>
        <rect
          x={-340}
          y={-330}
          width={680}
          height={660}
          rx={26}
          fill="none"
          stroke={colors.muted}
          strokeWidth={4}
          strokeDasharray="12 10"
        />
        <text x={-310} y={-276} fontSize={30} fontWeight={700} fill={colors.muted}>
          このフォルダー
        </text>
      </Appear>
      <SessionRow
        x={440}
        y={430}
        w={600}
        id="s42"
        title="O-42 の調査"
        note="error_max_turns"
        amount={progress(at(0), 0.4, 0.4)}
        frame={focus}
        opacity={1}
      />
      <SessionRow
        x={440}
        y={590}
        w={600}
        id="s81"
        title="O-81 の破損調査"
        note="最新  success"
        amount={progress(at(0), 0.9, 0.4)}
        opacity={1 - focus * 0.6}
      />
      <SessionRow
        x={440}
        y={750}
        w={600}
        id="s43"
        title="s42 の写し"
        note="fork"
        noteColor={colors.sdk}
        amount={progress(at(3), 0.6, 0.4)}
        opacity={1 - focus * 0.6}
      />
      <Method
        y={430}
        name="resume"
        desc="ID で指したセッションを続ける"
        color={colors.app}
        amount={progress(at(2), 0, 0.4)}
        frame={focus}
      />
      <Method
        y={590}
        name="continue"
        desc="フォルダーで最新のセッションを続ける"
        color={colors.claude}
        amount={progress(at(1), 0, 0.4)}
        opacity={1 - focus * 0.6}
      />
      <Method
        y={750}
        name="fork"
        desc="履歴を写して、別の道を試す"
        color={colors.sdk}
        amount={progress(at(3), 0, 0.4)}
        opacity={1 - focus * 0.6}
      />
      <g opacity={1 - focus * 0.6}>
        <Line
          from={{ x: 1110, y: 590 }}
          to={{ x: 760, y: 590 }}
          color={colors.claude}
          draw={progress(at(1), 0.4, 0.5)}
        />
      </g>
      <Line
        from={{ x: 1110, y: 430 }}
        to={{ x: 760, y: 430 }}
        color={colors.app}
        draw={progress(at(2), 0.4, 0.5)}
      />
    </Stage>
  );
}
