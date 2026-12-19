// 問16 [キー, 値] の配列を、値の大きい順に並べて返す。同じ値なら先に入った順
//     例: sortedByValue(Map { "a" => 1, "b" => 3 }) → [["b", 3], ["a", 1]]
// 引数と戻り値に型注釈を付けます。
// Map の entries() で入れた順に取り出します。
// スプレッド構文で [キー, 値] の配列にします。

export function sortedByValue(scores: Map<string, number>): [string, number][] {
  return [...scores.entries()].sort((a, b) => b[1] - a[1]);
}

export function podium(
  scores: Map<string, number>,
  places: number,
): { place: number; names: string[]; score: number }[] {
  const out: { place: number; names: string[]; score: number }[] = [];
  for (const [name, score] of sortedByValue(scores)) {
    const last = out.at(-1);
    if (last?.score === score) {
      last.names.push(name);
    } else if (out.length < places) {
      out.push({ place: out.length + 1, names: [name], score });
    } else {
      break;
    }
  }
  return out;
}
