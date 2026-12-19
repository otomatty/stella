// 問20 【型ガード】文字列が "red"、"green"、"blue" のどれかか。戻り値の型は value is "red" | "green" | "blue"
//     例: isColorName("red") → true

export function isColorName(value: string): value is "red" | "green" | "blue" {
  return value === "red" || value === "green" || value === "blue";
}

export function colorHistory(
  { limit = 3 }: { limit?: number },
  onReject: (x: unknown) => void,
): (...values: unknown[]) => ("red" | "green" | "blue")[] {
  const colors: ("red" | "green" | "blue")[] = [];
  return (...values) => {
    for (const raw of values) {
      const color = typeof raw === "string" ? raw.trim().toLowerCase() : "";
      if (isColorName(color)) {
        colors.push(color);
        if (colors.length > limit) {
          colors.shift();
        }
      } else {
        onReject(raw);
      }
    }
    return [...colors];
  };
}
