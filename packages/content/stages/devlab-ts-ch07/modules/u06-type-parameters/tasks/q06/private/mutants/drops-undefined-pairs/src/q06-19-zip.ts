// 問19 2つの配列の同じ番号どうしを [a, b] のタプルにした配列。長さは短い方に合わせる
//     例: zip([1, 2], ["a", "b", "c"]) → [[1, "a"], [2, "b"]]
// 型変数を使い、unknown で型を置き換えないでください。
// 2 つの配列の引数はそれぞれ readonly A[] と readonly B[] にします。

export function zip<A, B>(a: readonly A[], b: readonly B[]): [A, B][] {
  const result: [A, B][] = [];
  const right = b.values();
  for (const left of a) {
    const next = right.next();
    if (next.done === true) {
      break;
    }
    if (left !== undefined && next.value !== undefined) {
      result.push([left, next.value]);
    }
  }
  return result;
}

export function zipRemainder<A, B>(
  a: readonly A[],
  b: readonly B[],
): { pairs: [A, B][]; left: A[]; right: B[] } {
  const pairs = zip(a, b);
  return { pairs, left: a.slice(pairs.length), right: b.slice(pairs.length) };
}
