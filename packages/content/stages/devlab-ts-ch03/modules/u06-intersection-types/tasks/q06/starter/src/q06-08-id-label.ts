// 問8 識別番号と名前を表示用の文字列にする
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Named 型と Identified 型は定義済み。
//
// idLabel
//   引数: x（Named & Identified） ※ 名前と識別番号を持つオブジェクト
//   戻り値: string
//     "#3 山田" の形。番号が0でも表示し、名前との間は半角スペース1つ
//   条件:
//     - function で宣言する
//     - 引数の型に Named & Identified と書く
//   例: idLabel({ id: 0, name: "注文" }) → "#0 注文"
//
// 復習 問1、問5、02章Q01問7

export type Named = { name: string };

export type Identified = { id: number };

export function idLabel() {}
