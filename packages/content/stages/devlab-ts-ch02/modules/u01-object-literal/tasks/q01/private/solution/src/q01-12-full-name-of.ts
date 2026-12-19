// 問12 人 { firstName, lastName } を「姓 名」の順に半角スペースでつなぐ
//     例: fullNameOf({ firstName: "太郎", lastName: "山田" }) → "山田 太郎"
// 引数と戻り値には型注釈を付けます。
// オブジェクトの型は { name: string; age: number } のように書きます。型に type で名前を付けてもかまいません。
export function fullNameOf(person: { firstName: string; lastName: string }): string {
  return `${person.lastName} ${person.firstName}`;
}

export function nameTag(
  person: { firstName: string; lastName: string },
  number: number,
): { label: string; number: number } {
  const label = fullNameOf({
    firstName: person.firstName.trim(),
    lastName: person.lastName.trim(),
  });
  return { label, number };
}
