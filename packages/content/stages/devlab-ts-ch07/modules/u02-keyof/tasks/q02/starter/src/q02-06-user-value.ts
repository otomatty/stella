// 問6 型 UserValue を、User のすべてのプロパティの値の型のユニオン型として作る（User[keyof User]）
//
// 入力: 定義済みの型 User
// 出力: export する型 UserValue。User のすべてのプロパティの値の型のユニオン（string | number）と同じになる
// 例:
//   const v: UserValue = "taro"  // 代入できる
//   const v: UserValue = 20  // 代入できる
//   const v: UserValue = true  // 代入できない
// 条件:
//   - 型を手で書き並べず、User の型から作る
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// UserValue（keyof）。
//
// 復習　問1、問5、07章Q01問4

export type User = { id: number; name: string; email: string; age: number };

// ここに型 UserValue を書く
