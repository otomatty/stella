// 問9 来年の年齢と成人になるかどうかを求める
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Named 型と Aged 型は定義済み。
//
// 1. olderByOne
//   引数: person（Named & Aged）
//   戻り値: Named & Aged
//     name → person の名前
//     age → person の年齢に1を足した値
//   条件:
//     - function で宣言する
//     - 引数の型に Named & Aged と書く
//     - person を変更せず、新しいオブジェクトを返す
//   例: olderByOne({ name: "山田", age: 30 }) → { name: "山田", age: 31 }
//
// 2. nextYear
//   引数: person（Named & Aged）
//   戻り値: Named & Aged & { adult: boolean }
//     name → olderByOne が返した名前
//     age → olderByOne が返した年齢
//     adult → 来年の年齢が18歳以上なら true。それ以外は false
//   条件: person は変更しない
//   例: nextYear({ name: "佐藤", age: 17 }) → { name: "佐藤", age: 18, adult: true }
//
// 復習 問1、問3、02章Q03問7、03章Q02問17

export type Named = { name: string };

export type Aged = { age: number };

export function olderByOne() {}
