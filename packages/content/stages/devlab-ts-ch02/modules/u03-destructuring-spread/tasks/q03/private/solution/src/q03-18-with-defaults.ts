// 問18 { size?, color? } に、足りない値を size 10、color "black" で補ったオブジェクトを返す（既定値のオブジェクトの後ろに、スプレッドで重ねる）
//     例: withDefaults({ color: "red" }) → { size: 10, color: "red" }
// 引数と戻り値には型注釈を付けます。
export function withDefaults(options: { size?: number; color?: string }): {
  size: number;
  color: string;
} {
  return { size: 10, color: "black", ...options };
}

export function theme(
  base: { size?: number; color?: string },
  patch: { size?: number; color?: string },
): { size: number; color: string } {
  const { size, color } = withDefaults({ ...base, ...patch });
  const clean = color.trim().toLowerCase();
  return { size: Math.max(8, Math.min(32, size)), color: clean === "" ? "black" : clean };
}
