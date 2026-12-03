// 問13 shared/q05-modules.lib のデフォルト export を、greetUser という名前で re-export する（export { default as … } from …）
//
// 入力: なし（shared/q05-modules.lib のデフォルト export を、名前付きで再公開する問題）
// 出力: このファイルから import { greetUser } で使える関数 greetUser。shared/q05-modules.lib のデフォルト export の関数 greet と同じ関数（作り直さない）
// 例:
//   greetUser("佐藤") → "ようこそ、佐藤さん"
// 条件:
//   - export { default as … } from … の形で re-export する
//   - 関数を自分で書き直さない

// ここに re-export を書く
