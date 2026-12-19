// 問16 { name, age } を「山田（30歳）」にする
//     例: describeUser({ name: "山田", age: 30 }) → "山田（30歳）"
// 引数と戻り値には型注釈を付けてください。

export function describeUser(user: { name: string; age: number }): string {
  return `${user.name}（${user.age}歳）`;
}

export function receiveUser(log: string[], user: { name: string; age: number }): boolean {
  const name = user.name.trim();
  if (name === "" || user.age < 18) {
    return false;
  }
  log.push(describeUser({ ...user, name }));
  return true;
}
