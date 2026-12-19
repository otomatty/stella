// 問19 【型ガード】x と y が数値のオブジェクトか。戻り値の型は value is { x: number; y: number }
//     例: isPoint({ x: 1, y: 2 }) → true

export function isPoint(value: unknown): value is { x: number; y: number } {
  return (
    typeof value === "object" &&
    value !== null &&
    "x" in value &&
    "y" in value &&
    typeof value.x === "number" &&
    typeof value.y === "number"
  );
}

export function validPoints(
  values: readonly unknown[],
  accept: (x: number, y: number) => boolean,
): [number, number][] {
  const result: [number, number][] = [];
  for (const value of values) {
    if (
      isPoint(value) &&
      Number.isFinite(value.x) &&
      Number.isFinite(value.y) &&
      accept(value.x, value.y)
    ) {
      result.push([value.x, value.y]);
    }
  }
  return result;
}
