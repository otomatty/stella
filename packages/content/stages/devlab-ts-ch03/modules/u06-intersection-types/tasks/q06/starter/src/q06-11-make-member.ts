// 問11 会員情報を作り、登録に使える入力を選ぶ
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Named 型、Aged 型、Identified 型は定義済み。
//
// 1. makeMember
//   引数: name（string）
//   引数: age（number）
//   引数: id（number）
//   戻り値: Named & Aged & Identified
//     name → 渡された名前
//     age → 渡された年齢（0もそのまま）
//     id → 渡された番号（0もそのまま）
//   条件:
//     - function で宣言する
//     - 戻り値の型に Named & Aged & Identified と書く
//   例: makeMember("寿", 99, 0) → { name: "寿", age: 99, id: 0 }
//
// 2. memberFrom
//   引数: x（Named & Aged） ※ 登録前の名前と年齢
//   引数: id（number）
//   戻り値: (Named & Aged & Identified) | undefined
//     前後の空白を除いた名前が空か、18歳未満 → undefined
//     それ以外 → 整えた名前、x の年齢、id をまとめた会員情報
//   条件: 会員情報は makeMember で作る
//   例: memberFrom({ name: " 雪 ", age: 18 }, 8) → { name: "雪", age: 18, id: 8 }
//
// 復習 問2、問3、問8、02章Q01問6、03章Q03問5

export type Named = { name: string };

export type Aged = { age: number };

export type Identified = { id: number };

export function makeMember() {}
