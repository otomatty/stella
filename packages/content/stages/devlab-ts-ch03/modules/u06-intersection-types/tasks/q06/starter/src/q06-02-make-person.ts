// 問2 名前と年齢を1つのオブジェクトにまとめる
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Named 型と Aged 型は定義済み。
//
// makePerson
//   引数: name（string）
//   引数: age（number）
//   戻り値: Named & Aged
//     name → 渡された名前（空文字もそのまま）
//     age → 渡された年齢（0もそのまま）
//   条件:
//     - function で宣言する
//     - 戻り値の型に Named & Aged と書く
//   例: makePerson("", 0) → { name: "", age: 0 }
//   （図は Web の問題ページにあります）
//
// 復習 問1、02章Q01問5

export type Named = { name: string };

export type Aged = { age: number };

export function makePerson() {}
