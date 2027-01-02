// 問18 会員番号を調べ、利用者をゲスト・会員・停止に分ける
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. isGuest
//   引数: user（{ name: string; memberId?: number }）
//   戻り値: boolean
//     memberId が undefined → true（ゲスト）
//     memberId が数値（0も含む） → false
//   条件: undefined と比較して調べる
//   例: isGuest({ name: "山田" }) → true
//   例: isGuest({ name: "佐藤", memberId: 0 }) → false
//
// 2. access
//   引数: user（{ name: string; readonly memberId?: number; enabled?: boolean }）
//   戻り値: "ゲスト" | "会員" | "停止"
//     名前の前後の空白を除くと空、または enabled が false → "停止"
//     isGuest が true → "ゲスト"
//     それ以外 → "会員"
//   条件: 上から順に確かめる。enabled の省略だけでは停止にしない
//   例: access({ name: "空" }) → "ゲスト"
//   例: access({ name: "空", memberId: 0, enabled: false }) → "停止"
//   （図は Web の問題ページにあります）
//
// 復習 問2、問10、問16、02章Q01問1、01章Q05問9

export function isGuest() {}
