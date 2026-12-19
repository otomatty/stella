// 問題
// 1. 型 Id を「文字列または数値」のユニオン型として定義して export してください
//
// 2. normalizeId(id) を書いてください
//    - 数値なら、6桁になるように前を0で埋めた文字列にする
//    - 文字列なら、前後の空白を取り除き、英字を大文字にする
//    例: normalizeId(42)        → "000042"
//        normalizeId(" ab-01 ") → "AB-01"
//    ヒント: typeof id === "number" で、数値のときと文字列のときを分ける。padStart
//
// 3. joinIds(ids) を書いてください
//    ids の要素をそれぞれ normalizeId で整え、", " でつないだ文字列を返す。引数は readonly Id[]
//    例: joinIds([7, "x-9"]) → "000007, X-9"

export type Id = string | number;

export function normalizeId(id: Id): string {
  if (typeof id === "number") {
    return String(id).padStart(6, "0");
  }
  return id.trim().toUpperCase();
}

export function joinIds(ids: readonly Id[]): string {
  return ids.map(normalizeId).join(", ");
}

export function idReport(ids: readonly Id[]): { text: string; rejected: number[] } {
  const seen: string[] = [];
  const accepted: Id[] = [];
  const rejected: number[] = [];
  for (const [i, id] of ids.entries()) {
    const key = normalizeId(id);
    if (key === "" || seen.includes(key)) {
      rejected.push(i);
    } else {
      accepted.push(id);
      seen.push(key);
    }
  }
  return { text: joinIds(accepted), rejected };
}
