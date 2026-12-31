// 問3 名前の情報に識別番号を足す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Named 型と Identified 型は定義済み。
//
// withId
//   引数: x（Named） ※ 名前を持つオブジェクト
//   引数: id（number） ※ 識別番号
//   戻り値: Named & Identified
//     name → x の名前
//     id → 渡された番号（0もそのまま）
//   条件:
//     - function で宣言する
//     - 戻り値の型に Named & Identified と書く
//     - x を変更せず、新しいオブジェクトを返す
//   例: withId({ name: "机" }, 0) → { name: "机", id: 0 }
//
// 復習 問1、問2、02章Q03問2

export type Named = { name: string };

export type Identified = { id: number };

export function withId() {}
