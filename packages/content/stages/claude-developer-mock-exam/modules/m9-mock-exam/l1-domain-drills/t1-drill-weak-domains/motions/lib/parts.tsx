import { Appear } from "./shared";

export const colors = {
  ink: "#0E0E10",
  gray: "#EEEEF2",
  muted: "#5C5C66",
  faint: "#BDBDC6",
  accent: "#E62F9A",
  /** 採った案 */
  picked: "#8330C7",
  /** 見落とした条件 */
  missed: "#D97706",
  /** 戻るトピック */
  topic: "#2563EB",
  ok: "#16A34A",
  ng: "#E5342B",
};

export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';

/** 設問の選択肢。A は私の答え (外れ)、B は正解。 */
export const options = [
  { id: "A", text: "結果の文だけを、user の発言で送る" },
  { id: "B", text: "tool_use_id を付けた tool_result で返す" },
  { id: "C", text: "結果を、assistant の発言に書き足す" },
];

export function Check({ x, y, amount }: { x: number; y: number; amount: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <circle r={24} fill={colors.ok} />
      <path
        d="M -11 0 L -3 9 L 12 -9"
        fill="none"
        stroke="white"
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Appear>
  );
}

export function Cross({ x, y, amount }: { x: number; y: number; amount: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <circle r={24} fill={colors.ng} />
      <path
        d="M -10 -10 L 10 10 M 10 -10 L -10 10"
        fill="none"
        stroke="white"
        strokeWidth={5}
        strokeLinecap="round"
      />
    </Appear>
  );
}

/** 札 (文字の幅から枠の幅を決める)。原点は左上。 */
export function Chip({
  label,
  color,
  font = 26,
  amount = 1,
}: {
  label: string;
  color: string;
  font?: number;
  amount?: number;
}) {
  const width = Array.from(label).length * font + 40;
  return (
    <g opacity={amount}>
      <rect width={width} height={font * 1.7} rx={font * 0.45} fill={color} />
      <text x={20} y={font * 1.2} fontSize={font} fontWeight={700} fill="white">
        {label}
      </text>
    </g>
  );
}
