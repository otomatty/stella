// 問15 2つのオブジェクト { name } の name が同じなら true
//     例: isSameName({ name: "山田" }, { name: "山田" }) → true
// 引数と戻り値には型注釈を付けます。
// オブジェクトの型は { name: string; age: number } のように書きます。型に type で名前を付けてもかまいません。
export function isSameName(a: { name: string }, b: { name: string }): boolean {
  return a.name === b.name;
}

export function sameMember(
  a: { name: string; age: number },
  b: { name: string; age: number },
): boolean {
  const x = a.name.trim().toLowerCase();
  const y = b.name.trim().toLowerCase();
  return x !== "" && a.age === b.age && isSameName({ name: x }, { name: y });
}
