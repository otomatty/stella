// 問4 名前の情報に作成日時を足す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Named 型と Timestamped 型は定義済み。
//
// stamp
//   引数: x（Named） ※ 名前を持つオブジェクト
//   引数: createdAt（Date） ※ 記録する日時
//   戻り値: Named & Timestamped
//     name → x の名前
//     createdAt → 渡された日時
//   条件:
//     - function で宣言する
//     - 戻り値の型に Named & Timestamped と書く
//     - x を変更せず、新しいオブジェクトを返す
//   例: stamp({ name: "メモ" }, new Date(0)) → { name: "メモ", createdAt: new Date(0) }
//
// 復習 問2、問3、02章Q03問11

export type Named = { name: string };

export type Timestamped = { createdAt: Date };

export function stamp() {}
