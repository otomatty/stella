// 問15 RangeError なら true
//     例: isRangeError(new RangeError("x")) → true
// 引数と戻り値に型注釈を付けます。
// instanceof RangeError で判定します。
export function isRangeError(error: unknown): boolean {
  return error instanceof RangeError;
}

export function errorKind(error: unknown): "範囲" | "型" | "構文" | "その他" {
  if (isRangeError(error)) {
    return "範囲";
  }
  if (error instanceof TypeError) {
    return "型";
  }
  return error instanceof SyntaxError ? "構文" : "その他";
}

export function firstKnownError(
  errors: readonly unknown[],
): { index: number; kind: "範囲" | "型" | "構文" } | null {
  let index = 0;
  for (const error of errors) {
    const kind = errorKind(error);
    if (kind !== "その他") {
      return { index, kind };
    }
    index++;
  }
  return null;
}
