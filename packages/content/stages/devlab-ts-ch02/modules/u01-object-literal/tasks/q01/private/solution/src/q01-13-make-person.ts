// 問13 firstName と lastName から、人のオブジェクト { firstName, lastName } を作る
//     例: makePerson("太郎", "山田") → { firstName: "太郎", lastName: "山田" }
// 引数と戻り値には型注釈を付けます。
// オブジェクトの型は { name: string; age: number } のように書きます。型に type で名前を付けてもかまいません。
export function makePerson(
  firstName: string,
  lastName: string,
): { firstName: string; lastName: string } {
  return { firstName, lastName };
}

export function registerPerson(
  first: string,
  last: string,
): { firstName: string; lastName: string } {
  const f = first.trim();
  const l = last.trim();
  if (f === "" || l === "") {
    throw new Error("名前が必要です");
  }
  return makePerson(f, l);
}
