// 問11 name、age、id から Named & Aged & Identified を作る
//     例: makeMember("山田", 30, 1) → { name: "山田", age: 30, id: 1 }
// 引数と戻り値に型注釈を付ける。
// 戻り値の型には Named & Aged & Identified と書く。

export type Named = { name: string };

export type Aged = { age: number };

export type Identified = { id: number };

export function makeMember(name: string, age: number, id: number): Named & Aged & Identified {
  return { name, age, id };
}

export function memberFrom(x: Named & Aged, id: number): (Named & Aged & Identified) | undefined {
  const name = x.name.trim();
  return name === "" || x.age < 18 ? undefined : makeMember(name, x.age, id);
}
